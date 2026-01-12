/**
 * x64指令解码器
 */

import { ModRM, SIB, RexPrefix, Prefixes } from './types';
import { getRegisterName } from './registers';

/**
 * 解析REX前缀
 */
export function parseRexPrefix(byte: number): RexPrefix {
  return {
    present: (byte & 0xF0) === 0x40,
    w: (byte & 0x08) !== 0,
    r: (byte & 0x04) !== 0,
    x: (byte & 0x02) !== 0,
    b: (byte & 0x01) !== 0,
  };
}

/**
 * 解析ModR/M字节
 */
export function parseModRM(byte: number): ModRM {
  return {
    mod: (byte >> 6) & 0x03,
    reg: (byte >> 3) & 0x07,
    rm: byte & 0x07,
  };
}

/**
 * 解析SIB字节
 */
export function parseSIB(byte: number): SIB {
  return {
    scale: (byte >> 6) & 0x03,
    index: (byte >> 3) & 0x07,
    base: byte & 0x07,
  };
}

/**
 * 读取立即数
 */
export function readImmediate(
  bytes: number[],
  offset: number,
  size: number
): { value: number; newOffset: number } {
  let value = 0;
  
  for (let i = 0; i < size && offset + i < bytes.length; i++) {
    value |= bytes[offset + i] << (i * 8);
  }
  
  // 符号扩展（对于有符号立即数）
  if (size === 1 && (value & 0x80)) {
    value |= 0xFFFFFF00;
  } else if (size === 2 && (value & 0x8000)) {
    value |= 0xFFFF0000;
  } else if (size === 4 && (value & 0x80000000)) {
    // 32位符号扩展：在JavaScript中，负数已经是32位有符号表示
    // 使用|0强制转换为32位有符号整数
    value = value | 0;
  }
  
  return { value, newOffset: offset + size };
}

/**
 * 获取操作数大小
 */
export function getOperandSize(
  rex: RexPrefix | undefined,
  hasOperandSizePrefix: boolean,
  defaultSize: number = 32
): number {
  if (rex?.w) {
    return 64;
  }
  if (hasOperandSizePrefix) {
    return 16;
  }
  return defaultSize;
}

/**
 * 解码ModR/M操作数
 */
export function decodeModRMOperand(
  modrm: ModRM,
  bytes: number[],
  offset: number,
  size: number,
  rex: RexPrefix | undefined,
  isReg: boolean,
  instructionAddress?: number,
  startOffset?: number
): { operand: string; newOffset: number } {
  if (isReg) {
    // 寄存器操作数
    let regIndex = modrm.reg;
    if (rex?.r) {
      regIndex |= 0x08;
    }
    const regName = getRegisterName(regIndex, size, rex?.present);
    return { operand: regName, newOffset: offset };
  }
  
  // R/M操作数
  let rmIndex = modrm.rm;
  if (rex?.b) {
    rmIndex |= 0x08;
  }
  
  // mod = 11: 寄存器
  if (modrm.mod === 0x03) {
    const regName = getRegisterName(rmIndex, size, rex?.present);
    return { operand: regName, newOffset: offset };
  }
  
  // 内存操作数
  let displacement = 0;
  let newOffset = offset;
  let hasDisp = false;
  let dispSize = 0;
  
  // 检查是否需要SIB字节
  // 注意：这里应该检查原始的 modrm.rm 值，而不是扩展后的 rmIndex
  // 因为 SIB 的需求是基于 ModR/M 字节本身，不受 REX 前缀影响
  const needsSIB = (modrm.rm === 4);
  let sib: SIB | undefined;
  
  if (needsSIB && modrm.mod !== 0x03) {
    if (newOffset < bytes.length) {
      sib = parseSIB(bytes[newOffset]);
      newOffset++;
    }
  }
  
  // 确定位移大小
  if (modrm.mod === 0x01) {
    dispSize = 1;
    hasDisp = true;
  } else if (modrm.mod === 0x02) {
    dispSize = 4;
    hasDisp = true;
  } else if (modrm.mod === 0x00 && modrm.rm === 5 && !needsSIB) {
    // RIP-relative addressing (仅当不使用 SIB 时)
    dispSize = 4;
    hasDisp = true;
  } else if (modrm.mod === 0x00 && needsSIB && sib && sib.base === 5) {
    // SIB with no base register (disp32 only)
    dispSize = 4;
    hasDisp = true;
  }
  
  // 读取位移
  if (hasDisp) {
    const immResult = readImmediate(bytes, newOffset, dispSize);
    displacement = immResult.value;
    newOffset = immResult.newOffset;
  }
  
  // 构建内存操作数字符串
  let memOperand = '';
  
  if (sib) {
    // 有SIB字节
    let baseIndex = sib.base;
    let indexReg = sib.index;
    
    if (rex?.b) {
      baseIndex |= 0x08;
    }
    if (rex?.x) {
      indexReg |= 0x08;
    }
    
    const parts: string[] = [];
    
    // Base register
    if (modrm.mod === 0x00 && sib.base === 5) {
      // 特殊情况：无base，使用disp32
    } else {
      const baseName = getRegisterName(baseIndex, 64, true);
      parts.push(baseName);
    }
    
    // Index register
    // 注意：RSP/R12 (index & 0x07 == 4) 不能作为 index register
    if ((indexReg & 0x07) !== 4) {
      const indexName = getRegisterName(indexReg, 64, true);
      const scale = 1 << sib.scale;
      if (scale > 1) {
        parts.push(`${indexName}*${scale}`);
      } else {
        parts.push(indexName);
      }
    }
    
    memOperand = parts.join('+');
    
    if (displacement !== 0 || parts.length === 0) {
      if (parts.length > 0) {
        memOperand += displacement >= 0 ? `+0x${displacement.toString(16)}` : `-0x${(-displacement).toString(16)}`;
      } else {
        // 位移为绝对地址时，转换为无符号表示
        const absDisp = displacement < 0 ? (displacement >>> 0) : displacement;
        memOperand = `0x${absDisp.toString(16)}`;
      }
    }
  } else if (modrm.mod === 0x00 && rmIndex === 5) {
    // RIP-relative addressing
    if (instructionAddress !== undefined && startOffset !== undefined) {
      // 计算下一条指令的地址（当前指令地址 + 已读取的字节数）
      const nextInstructionAddr = instructionAddress + (newOffset - startOffset);
      // 计算目标地址
      const targetAddr = nextInstructionAddr + displacement;
      memOperand = `0x${targetAddr.toString(16)}`;
    } else {
      // 如果没有指令地址信息，显示 rip+偏移
      if (displacement >= 0) {
        memOperand = `rip+0x${displacement.toString(16)}`;
      } else {
        memOperand = `rip-0x${(-displacement).toString(16)}`;
      }
    }
  } else {
    // 简单寄存器间接寻址
    const regName = getRegisterName(rmIndex, 64, true);
    memOperand = regName;
    
    if (displacement !== 0) {
      memOperand += displacement >= 0 ? `+0x${displacement.toString(16)}` : `-0x${(-displacement).toString(16)}`;
    }
  }
  
  // 添加大小前缀
  const sizeStr = size === 8 ? 'byte' : size === 16 ? 'word' : size === 32 ? 'dword' : 'qword';
  return { operand: `${sizeStr} ptr [${memOperand}]`, newOffset };
}

/**
 * 格式化立即数
 */
export function formatImmediate(value: number, size: number): string {
  // 对于不同大小的立即数，进行适当的掩码处理
  if (size === 1) {
    const masked = value & 0xFF;
    return `0x${masked.toString(16)}`;
  } else if (size === 2) {
    const masked = value & 0xFFFF;
    return `0x${masked.toString(16)}`;
  } else if (size === 4) {
    // 32位立即数，使用 >>> 0 转换为无符号
    const masked = value >>> 0;
    return `0x${masked.toString(16)}`;
  } else {
    // 8字节立即数，不使用 >>> 0 避免截断
    if (value < 0) {
      // 处理负数，转换为正数表示
      return `0x${(value >>> 0).toString(16)}`;
    }
    return `0x${value.toString(16)}`;
  }
}

/**
 * 格式化相对跳转地址
 */
export function formatRelativeAddress(
  currentAddress: number,
  instructionLength: number,
  offset: number
): string {
  const target = currentAddress + instructionLength + offset;
  // 使用 Math.abs 和正确的 toString(16) 处理，避免 >>> 0 截断为32位
  if (target < 0) {
    return `0x${Math.abs(target).toString(16)}`;
  }
  return `0x${target.toString(16)}`;
}

