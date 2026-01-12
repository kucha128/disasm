/**
 * x64寄存器定义
 */

/** 64位通用寄存器 */
export const REG64 = [
  'rax', 'rcx', 'rdx', 'rbx', 'rsp', 'rbp', 'rsi', 'rdi',
  'r8', 'r9', 'r10', 'r11', 'r12', 'r13', 'r14', 'r15'
];

/** 32位通用寄存器 */
export const REG32 = [
  'eax', 'ecx', 'edx', 'ebx', 'esp', 'ebp', 'esi', 'edi',
  'r8d', 'r9d', 'r10d', 'r11d', 'r12d', 'r13d', 'r14d', 'r15d'
];

/** 16位通用寄存器 */
export const REG16 = [
  'ax', 'cx', 'dx', 'bx', 'sp', 'bp', 'si', 'di',
  'r8w', 'r9w', 'r10w', 'r11w', 'r12w', 'r13w', 'r14w', 'r15w'
];

/** 8位通用寄存器 */
export const REG8 = [
  'al', 'cl', 'dl', 'bl', 'spl', 'bpl', 'sil', 'dil',
  'r8b', 'r9b', 'r10b', 'r11b', 'r12b', 'r13b', 'r14b', 'r15b'
];

/** 8位通用寄存器（无REX） */
export const REG8_NOREX = [
  'al', 'cl', 'dl', 'bl', 'ah', 'ch', 'dh', 'bh'
];

/** 段寄存器 */
export const SEGMENT_REGS = [
  'es', 'cs', 'ss', 'ds', 'fs', 'gs'
];

/**
 * 获取寄存器名称
 */
export function getRegisterName(
  index: number,
  size: number,
  hasRex: boolean = false
): string {
  const idx = index & 0x0F;
  
  switch (size) {
    case 64:
      return REG64[idx] || 'unknown';
    case 32:
      return REG32[idx] || 'unknown';
    case 16:
      return REG16[idx] || 'unknown';
    case 8:
      if (hasRex || idx >= 4) {
        return REG8[idx] || 'unknown';
      }
      return REG8_NOREX[idx] || 'unknown';
    default:
      return 'unknown';
  }
}

