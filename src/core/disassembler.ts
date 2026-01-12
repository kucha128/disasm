/**
 * x64反汇编器主类
 */

import { DisassembledInstruction, Prefixes, RexPrefix } from './types';
import { 
  OPCODE_MAP_1BYTE, 
  OPCODE_MAP_2BYTE, 
  OpcodeInfo,
  ALU_GROUP1,
  GROUP_1A,
  GROUP_2,
  GROUP_3,
  GROUP_4,
  GROUP_5
} from './opcodes';
import {
  parseRexPrefix,
  parseModRM,
  getOperandSize,
  decodeModRMOperand,
  readImmediate,
  formatImmediate,
  formatRelativeAddress
} from './decoder';
import { getRegisterName } from './registers';

export class X64Disassembler {
  /**
   * 反汇编单条指令
   */
  public disassembleOne(
    bytes: number[],
    address: number = 0,
    offset: number = 0
  ): DisassembledInstruction | null {
    if (offset >= bytes.length) {
      return null;
    }

    const startOffset = offset;
    const prefixes: Prefixes = {};
    
    // 解析前缀
    while (offset < bytes.length) {
      const byte = bytes[offset];
      
      // REX前缀 (0x40-0x4F)
      if ((byte >= 0x40 && byte <= 0x4F) && !prefixes.rex) {
        prefixes.rex = parseRexPrefix(byte);
        offset++;
        continue;
      }
      
      // 其他前缀
      if (byte === 0x66) {
        prefixes.operandSize = true;
        offset++;
        continue;
      }
      if (byte === 0x67) {
        prefixes.addressSize = true;
        offset++;
        continue;
      }
      if (byte === 0xF0) {
        prefixes.lock = true;
        offset++;
        continue;
      }
      if (byte === 0xF2) {
        prefixes.repne = true;
        offset++;
        continue;
      }
      if (byte === 0xF3) {
        prefixes.rep = true;
        offset++;
        continue;
      }
      
      // 段前缀
      if (byte === 0x26) {
        prefixes.segmentOverride = 'es';
        offset++;
        continue;
      }
      if (byte === 0x2E) {
        prefixes.segmentOverride = 'cs';
        offset++;
        continue;
      }
      if (byte === 0x36) {
        prefixes.segmentOverride = 'ss';
        offset++;
        continue;
      }
      if (byte === 0x3E) {
        prefixes.segmentOverride = 'ds';
        offset++;
        continue;
      }
      if (byte === 0x64) {
        prefixes.segmentOverride = 'fs';
        offset++;
        continue;
      }
      if (byte === 0x65) {
        prefixes.segmentOverride = 'gs';
        offset++;
        continue;
      }
      
      // 前缀解析完成
      break;
    }
    
    if (offset >= bytes.length) {
      return null;
    }
    
    // 读取操作码
    let opcode = bytes[offset];
    offset++;
    
    // 双字节操作码
    let opcodeInfo: OpcodeInfo | undefined;
    let is2Byte = false;
    
    if (opcode === 0x0F) {
      if (offset >= bytes.length) {
        return null;
      }
      opcode = bytes[offset];
      offset++;
      opcodeInfo = OPCODE_MAP_2BYTE[opcode];
      is2Byte = true;
    } else {
      opcodeInfo = OPCODE_MAP_1BYTE[opcode];
    }
    
    if (!opcodeInfo) {
      // 未知指令
      const instrBytes = bytes.slice(startOffset, offset);
      return {
        address: address + startOffset,
        bytes: instrBytes,
        mnemonic: 'db',
        operands: `0x${opcode.toString(16).padStart(2, '0')}`,
        instruction: `db 0x${opcode.toString(16).padStart(2, '0')}`,
        length: instrBytes.length
      };
    }
    
    // 解码指令
    const result = this.decodeInstruction(
      opcodeInfo,
      bytes,
      offset,
      prefixes,
      address + startOffset,
      opcode,
      startOffset
    );
    
    const instrBytes = bytes.slice(startOffset, result.newOffset);
    const fullInstruction = result.operands 
      ? `${result.mnemonic} ${result.operands}`
      : result.mnemonic;
    
    return {
      address: address + startOffset,
      bytes: instrBytes,
      mnemonic: result.mnemonic,
      operands: result.operands,
      instruction: fullInstruction,
      length: instrBytes.length
    };
  }
  
  /**
   * 反汇编多条指令
   */
  public disassemble(
    bytes: number[],
    address: number = 0,
    maxInstructions: number = 10
  ): DisassembledInstruction[] {
    const instructions: DisassembledInstruction[] = [];
    let offset = 0;
    
    while (offset < bytes.length && instructions.length < maxInstructions) {
      const instr = this.disassembleOne(bytes, address, offset);
      if (!instr) {
        break;
      }
      instructions.push(instr);
      offset += instr.length;
    }
    
    return instructions;
  }
  
  /**
   * 解码指令细节
   */
  private decodeInstruction(
    opcodeInfo: OpcodeInfo,
    bytes: number[],
    offset: number,
    prefixes: Prefixes,
    address: number,
    opcode: number,
    startOffset: number
  ): { mnemonic: string; operands: string; newOffset: number } {
    let mnemonic = opcodeInfo.mnemonic;
    let operands = '';
    let newOffset = offset;
    
    const operandSize = getOperandSize(
      prefixes.rex,
      prefixes.operandSize || false
    );
    
    // 处理特殊指令
    if (mnemonic.startsWith('rex')) {
      // REX前缀不应该作为独立指令出现
      return { mnemonic: 'db', operands: `0x${opcode.toString(16)}`, newOffset: offset };
    }
    
    // 处理固定使用 AL/rAX 的指令（带立即数）
    if ((opcodeInfo.operands === 'AL,Ib' || opcodeInfo.operands === 'rAX,Iz') && opcodeInfo.immediateSize) {
      const immSize = opcodeInfo.immediateSize;
      const immResult = readImmediate(bytes, newOffset, immSize);
      const regName = opcodeInfo.operands === 'AL,Ib' ? 'al' : 
                     prefixes.rex?.w ? 'rax' : 'eax';
      operands = `${regName}, ${formatImmediate(immResult.value, immSize)}`;
      newOffset = immResult.newOffset;
      return { mnemonic, operands, newOffset };
    }
    
    // 处理寄存器编码在操作码低3位的指令（PUSH/POP/MOV reg,imm）
    // 这些指令的操作数格式是 'rAX', 'rCX' 等（寄存器名称作为操作数）
    if ((opcodeInfo.operands.includes('rAX') || 
        opcodeInfo.operands.includes('rCX') ||
        opcodeInfo.operands.includes('rDX') ||
        opcodeInfo.operands.includes('rBX') ||
        opcodeInfo.operands.includes('rSP') ||
        opcodeInfo.operands.includes('rBP') ||
        opcodeInfo.operands.includes('rSI') ||
        opcodeInfo.operands.includes('rDI')) &&
        !opcodeInfo.operands.includes(',')) {  // 确保不是 "rAX,Iz" 格式
      
      const regIndex = (opcode & 0x07) | (prefixes.rex?.b ? 0x08 : 0);
      const regName = getRegisterName(regIndex, operandSize, prefixes.rex?.present);
      
      if (opcodeInfo.operands.includes('Iv') || opcodeInfo.operands.includes('Ib')) {
        // MOV reg, imm
        const immSize = prefixes.rex?.w ? 8 : opcodeInfo.immediateSize || 4;
        const immResult = readImmediate(bytes, newOffset, immSize);
        operands = `${regName}, ${formatImmediate(immResult.value, immSize)}`;
        newOffset = immResult.newOffset;
      } else {
        operands = regName;
      }
      
      return { mnemonic, operands, newOffset };
    }
    
    // 处理ModR/M指令
    if (opcodeInfo.hasModRM) {
      if (newOffset >= bytes.length) {
        return { mnemonic: 'invalid', operands: '', newOffset };
      }
      
      const modrm = parseModRM(bytes[newOffset]);
      newOffset++;
      
      // 处理分组指令
      if (mnemonic === 'alu') {
        mnemonic = ALU_GROUP1[modrm.reg] || 'unknown';
      } else if (mnemonic === 'group1a') {
        mnemonic = GROUP_1A[modrm.reg] || 'unknown';
      } else if (mnemonic === 'group2') {
        mnemonic = GROUP_2[modrm.reg] || 'unknown';
      } else if (mnemonic === 'group3') {
        mnemonic = GROUP_3[modrm.reg] || 'unknown';
      } else if (mnemonic === 'group4') {
        mnemonic = GROUP_4[modrm.reg] || 'unknown';
      } else if (mnemonic === 'group5') {
        mnemonic = GROUP_5[modrm.reg] || 'unknown';
      }
      
      const opSize = opcodeInfo.operands.includes('Eb') || opcodeInfo.operands.includes('Gb') ? 8 :
                     opcodeInfo.operands.includes('Ew') || opcodeInfo.operands.includes('Gw') ? 16 :
                     operandSize;
      
      // 解码操作数
      if (opcodeInfo.operands.includes('Gv') || opcodeInfo.operands.includes('Gb')) {
        // 寄存器到寄存器/内存
        const regResult = decodeModRMOperand(modrm, bytes, newOffset, opSize, prefixes.rex, true, address, startOffset);
        const rmResult = decodeModRMOperand(modrm, bytes, newOffset, opSize, prefixes.rex, false, address, startOffset);
        newOffset = rmResult.newOffset;
        
        if (opcodeInfo.operands.startsWith('G')) {
          operands = `${regResult.operand}, ${rmResult.operand}`;
        } else {
          operands = `${rmResult.operand}, ${regResult.operand}`;
        }
        
        // 检查是否有立即数（如 IMUL r32, r/m32, imm32）
        if (opcodeInfo.immediateSize) {
          const immResult = readImmediate(bytes, newOffset, opcodeInfo.immediateSize);
          operands += `, ${formatImmediate(immResult.value, opcodeInfo.immediateSize)}`;
          newOffset = immResult.newOffset;
        }
      } else if (opcodeInfo.operands.includes('Ev') || opcodeInfo.operands.includes('Eb')) {
        // 内存/寄存器操作数
        const rmResult = decodeModRMOperand(modrm, bytes, newOffset, opSize, prefixes.rex, false, address, startOffset);
        newOffset = rmResult.newOffset;
        operands = rmResult.operand;
        
        // 如果有立即数
        if (opcodeInfo.immediateSize) {
          const immResult = readImmediate(bytes, newOffset, opcodeInfo.immediateSize);
          operands += `, ${formatImmediate(immResult.value, opcodeInfo.immediateSize)}`;
          newOffset = immResult.newOffset;
        }
      }
    } else if (opcodeInfo.immediateSize) {
      // 只有立即数的指令
      const immSize = opcodeInfo.immediateSize;
      
      if (opcodeInfo.operands.includes('J')) {
        // 跳转指令
        const immResult = readImmediate(bytes, newOffset, immSize);
        // 计算完整指令长度：从 startOffset 到读取立即数之后
        const instrLength = immResult.newOffset - startOffset;
        const targetAddr = formatRelativeAddress(address, instrLength, immResult.value);
        operands = targetAddr;
        newOffset = immResult.newOffset;
      } else {
        // 普通立即数
        const immResult = readImmediate(bytes, newOffset, immSize);
        
        if (opcodeInfo.operands.includes('AL') || opcodeInfo.operands.includes('rAX')) {
          const regName = opcodeInfo.operands.includes('AL') ? 'al' : 
                         prefixes.rex?.w ? 'rax' : 'eax';
          operands = `${regName}, ${formatImmediate(immResult.value, immSize)}`;
        } else {
          operands = formatImmediate(immResult.value, immSize);
        }
        newOffset = immResult.newOffset;
      }
    }
    
    return { mnemonic, operands, newOffset };
  }
  
  /**
   * 格式化输出反汇编结果
   */
  public formatInstruction(instr: DisassembledInstruction, showBytes: boolean = true): string {
    const addrStr = `${instr.address.toString(16).padStart(8, '0')}`;
    
    if (showBytes) {
      const bytesStr = instr.bytes
        .map(b => b.toString(16).padStart(2, '0'))
        .join(' ')
        .padEnd(24, ' ');
      return `${addrStr}  ${bytesStr}  ${instr.instruction}`;
    } else {
      return `${addrStr}  ${instr.instruction}`;
    }
  }
}

