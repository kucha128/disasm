/**
 * x64反汇编器类型定义
 */

/** 反汇编指令结果 */
export interface DisassembledInstruction {
  /** 指令地址 */
  address: number;
  /** 原始字节 */
  bytes: number[];
  /** 指令助记符 */
  mnemonic: string;
  /** 操作数字符串 */
  operands: string;
  /** 完整指令文本 */
  instruction: string;
  /** 指令长度（字节） */
  length: number;
}

/** 操作数类型 */
export enum OperandType {
  None,
  Register,
  Memory,
  Immediate,
  Relative,
}

/** 操作数 */
export interface Operand {
  type: OperandType;
  value: string;
  size: number; // 操作数大小（位）
}

/** REX前缀 */
export interface RexPrefix {
  present: boolean;
  w: boolean; // 64位操作数
  r: boolean; // ModR/M reg扩展
  x: boolean; // SIB index扩展
  b: boolean; // ModR/M r/m, SIB base, 或opcode reg扩展
}

/** ModR/M字节 */
export interface ModRM {
  mod: number; // 2位
  reg: number; // 3位
  rm: number;  // 3位
}

/** SIB字节 */
export interface SIB {
  scale: number; // 2位
  index: number; // 3位
  base: number;  // 3位
}

/** 指令前缀 */
export interface Prefixes {
  rex?: RexPrefix;
  operandSize?: boolean; // 0x66
  addressSize?: boolean; // 0x67
  lock?: boolean;        // 0xF0
  repne?: boolean;       // 0xF2
  rep?: boolean;         // 0xF3
  segmentOverride?: string;
}

