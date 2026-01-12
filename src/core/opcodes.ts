/**
 * x64指令操作码定义
 */

/** 指令信息 */
export interface OpcodeInfo {
  mnemonic: string;
  operands: string; // 操作数格式
  hasModRM?: boolean;
  immediateSize?: number; // 立即数大小（字节）
}

/** 单字节操作码表 */
export const OPCODE_MAP_1BYTE: { [key: number]: OpcodeInfo } = {
  // ADD
  0x00: { mnemonic: 'add', operands: 'Eb,Gb', hasModRM: true },
  0x01: { mnemonic: 'add', operands: 'Ev,Gv', hasModRM: true },
  0x02: { mnemonic: 'add', operands: 'Gb,Eb', hasModRM: true },
  0x03: { mnemonic: 'add', operands: 'Gv,Ev', hasModRM: true },
  0x04: { mnemonic: 'add', operands: 'AL,Ib', immediateSize: 1 },
  0x05: { mnemonic: 'add', operands: 'rAX,Iz', immediateSize: 4 },
  
  // OR
  0x08: { mnemonic: 'or', operands: 'Eb,Gb', hasModRM: true },
  0x09: { mnemonic: 'or', operands: 'Ev,Gv', hasModRM: true },
  0x0A: { mnemonic: 'or', operands: 'Gb,Eb', hasModRM: true },
  0x0B: { mnemonic: 'or', operands: 'Gv,Ev', hasModRM: true },
  0x0C: { mnemonic: 'or', operands: 'AL,Ib', immediateSize: 1 },
  0x0D: { mnemonic: 'or', operands: 'rAX,Iz', immediateSize: 4 },
  
  // ADC (Add with Carry)
  0x10: { mnemonic: 'adc', operands: 'Eb,Gb', hasModRM: true },
  0x11: { mnemonic: 'adc', operands: 'Ev,Gv', hasModRM: true },
  0x12: { mnemonic: 'adc', operands: 'Gb,Eb', hasModRM: true },
  0x13: { mnemonic: 'adc', operands: 'Gv,Ev', hasModRM: true },
  0x14: { mnemonic: 'adc', operands: 'AL,Ib', immediateSize: 1 },
  0x15: { mnemonic: 'adc', operands: 'rAX,Iz', immediateSize: 4 },
  
  // SBB (Subtract with Borrow)
  0x18: { mnemonic: 'sbb', operands: 'Eb,Gb', hasModRM: true },
  0x19: { mnemonic: 'sbb', operands: 'Ev,Gv', hasModRM: true },
  0x1A: { mnemonic: 'sbb', operands: 'Gb,Eb', hasModRM: true },
  0x1B: { mnemonic: 'sbb', operands: 'Gv,Ev', hasModRM: true },
  0x1C: { mnemonic: 'sbb', operands: 'AL,Ib', immediateSize: 1 },
  0x1D: { mnemonic: 'sbb', operands: 'rAX,Iz', immediateSize: 4 },
  
  // AND
  0x20: { mnemonic: 'and', operands: 'Eb,Gb', hasModRM: true },
  0x21: { mnemonic: 'and', operands: 'Ev,Gv', hasModRM: true },
  0x22: { mnemonic: 'and', operands: 'Gb,Eb', hasModRM: true },
  0x23: { mnemonic: 'and', operands: 'Gv,Ev', hasModRM: true },
  0x24: { mnemonic: 'and', operands: 'AL,Ib', immediateSize: 1 },
  0x25: { mnemonic: 'and', operands: 'rAX,Iz', immediateSize: 4 },
  
  // SUB
  0x28: { mnemonic: 'sub', operands: 'Eb,Gb', hasModRM: true },
  0x29: { mnemonic: 'sub', operands: 'Ev,Gv', hasModRM: true },
  0x2A: { mnemonic: 'sub', operands: 'Gb,Eb', hasModRM: true },
  0x2B: { mnemonic: 'sub', operands: 'Gv,Ev', hasModRM: true },
  0x2C: { mnemonic: 'sub', operands: 'AL,Ib', immediateSize: 1 },
  0x2D: { mnemonic: 'sub', operands: 'rAX,Iz', immediateSize: 4 },
  
  // XOR
  0x30: { mnemonic: 'xor', operands: 'Eb,Gb', hasModRM: true },
  0x31: { mnemonic: 'xor', operands: 'Ev,Gv', hasModRM: true },
  0x32: { mnemonic: 'xor', operands: 'Gb,Eb', hasModRM: true },
  0x33: { mnemonic: 'xor', operands: 'Gv,Ev', hasModRM: true },
  0x34: { mnemonic: 'xor', operands: 'AL,Ib', immediateSize: 1 },
  0x35: { mnemonic: 'xor', operands: 'rAX,Iz', immediateSize: 4 },
  
  // CMP
  0x38: { mnemonic: 'cmp', operands: 'Eb,Gb', hasModRM: true },
  0x39: { mnemonic: 'cmp', operands: 'Ev,Gv', hasModRM: true },
  0x3A: { mnemonic: 'cmp', operands: 'Gb,Eb', hasModRM: true },
  0x3B: { mnemonic: 'cmp', operands: 'Gv,Ev', hasModRM: true },
  0x3C: { mnemonic: 'cmp', operands: 'AL,Ib', immediateSize: 1 },
  0x3D: { mnemonic: 'cmp', operands: 'rAX,Iz', immediateSize: 4 },
  
  // REX prefixes (0x40-0x4F in x86-64 mode)
  0x40: { mnemonic: 'rex', operands: '' },
  0x41: { mnemonic: 'rex.b', operands: '' },
  0x42: { mnemonic: 'rex.x', operands: '' },
  0x43: { mnemonic: 'rex.xb', operands: '' },
  0x44: { mnemonic: 'rex.r', operands: '' },
  0x45: { mnemonic: 'rex.rb', operands: '' },
  0x46: { mnemonic: 'rex.rx', operands: '' },
  0x47: { mnemonic: 'rex.rxb', operands: '' },
  0x48: { mnemonic: 'rex.w', operands: '' },
  0x49: { mnemonic: 'rex.wb', operands: '' },
  0x4A: { mnemonic: 'rex.wx', operands: '' },
  0x4B: { mnemonic: 'rex.wxb', operands: '' },
  0x4C: { mnemonic: 'rex.wr', operands: '' },
  0x4D: { mnemonic: 'rex.wrb', operands: '' },
  0x4E: { mnemonic: 'rex.wrx', operands: '' },
  0x4F: { mnemonic: 'rex.wrxb', operands: '' },
  
  // PUSH
  0x50: { mnemonic: 'push', operands: 'rAX' },
  0x51: { mnemonic: 'push', operands: 'rCX' },
  0x52: { mnemonic: 'push', operands: 'rDX' },
  0x53: { mnemonic: 'push', operands: 'rBX' },
  0x54: { mnemonic: 'push', operands: 'rSP' },
  0x55: { mnemonic: 'push', operands: 'rBP' },
  0x56: { mnemonic: 'push', operands: 'rSI' },
  0x57: { mnemonic: 'push', operands: 'rDI' },
  
  // POP
  0x58: { mnemonic: 'pop', operands: 'rAX' },
  0x59: { mnemonic: 'pop', operands: 'rCX' },
  0x5A: { mnemonic: 'pop', operands: 'rDX' },
  0x5B: { mnemonic: 'pop', operands: 'rBX' },
  0x5C: { mnemonic: 'pop', operands: 'rSP' },
  0x5D: { mnemonic: 'pop', operands: 'rBP' },
  0x5E: { mnemonic: 'pop', operands: 'rSI' },
  0x5F: { mnemonic: 'pop', operands: 'rDI' },
  
  // MOVSXD (Sign-extend 32-bit to 64-bit)
  0x63: { mnemonic: 'movsxd', operands: 'Gv,Ed', hasModRM: true },
  
  // IMUL immediate forms
  0x69: { mnemonic: 'imul', operands: 'Gv,Ev,Iz', hasModRM: true, immediateSize: 4 },
  0x6B: { mnemonic: 'imul', operands: 'Gv,Ev,Ib', hasModRM: true, immediateSize: 1 },
  
  // Conditional jumps (short)
  0x70: { mnemonic: 'jo', operands: 'Jb', immediateSize: 1 },
  0x71: { mnemonic: 'jno', operands: 'Jb', immediateSize: 1 },
  0x72: { mnemonic: 'jb', operands: 'Jb', immediateSize: 1 },
  0x73: { mnemonic: 'jnb', operands: 'Jb', immediateSize: 1 },
  0x74: { mnemonic: 'jz', operands: 'Jb', immediateSize: 1 },
  0x75: { mnemonic: 'jnz', operands: 'Jb', immediateSize: 1 },
  0x76: { mnemonic: 'jbe', operands: 'Jb', immediateSize: 1 },
  0x77: { mnemonic: 'ja', operands: 'Jb', immediateSize: 1 },
  0x78: { mnemonic: 'js', operands: 'Jb', immediateSize: 1 },
  0x79: { mnemonic: 'jns', operands: 'Jb', immediateSize: 1 },
  0x7A: { mnemonic: 'jp', operands: 'Jb', immediateSize: 1 },
  0x7B: { mnemonic: 'jnp', operands: 'Jb', immediateSize: 1 },
  0x7C: { mnemonic: 'jl', operands: 'Jb', immediateSize: 1 },
  0x7D: { mnemonic: 'jge', operands: 'Jb', immediateSize: 1 },
  0x7E: { mnemonic: 'jle', operands: 'Jb', immediateSize: 1 },
  0x7F: { mnemonic: 'jg', operands: 'Jb', immediateSize: 1 },
  
  // ALU operations (Group 1)
  0x80: { mnemonic: 'alu', operands: 'Eb,Ib', hasModRM: true, immediateSize: 1 },
  0x81: { mnemonic: 'alu', operands: 'Ev,Iz', hasModRM: true, immediateSize: 4 },
  0x82: { mnemonic: 'alu', operands: 'Eb,Ib', hasModRM: true, immediateSize: 1 }, // Same as 0x80
  0x83: { mnemonic: 'alu', operands: 'Ev,Ib', hasModRM: true, immediateSize: 1 },
  
  // TEST
  0x84: { mnemonic: 'test', operands: 'Eb,Gb', hasModRM: true },
  0x85: { mnemonic: 'test', operands: 'Ev,Gv', hasModRM: true },
  
  // XCHG
  0x86: { mnemonic: 'xchg', operands: 'Eb,Gb', hasModRM: true },
  0x87: { mnemonic: 'xchg', operands: 'Ev,Gv', hasModRM: true },
  
  // MOV
  0x88: { mnemonic: 'mov', operands: 'Eb,Gb', hasModRM: true },
  0x89: { mnemonic: 'mov', operands: 'Ev,Gv', hasModRM: true },
  0x8A: { mnemonic: 'mov', operands: 'Gb,Eb', hasModRM: true },
  0x8B: { mnemonic: 'mov', operands: 'Gv,Ev', hasModRM: true },
  0x8C: { mnemonic: 'mov', operands: 'Ew,Sw', hasModRM: true }, // MOV r/m16, Sreg
  
  // LEA
  0x8D: { mnemonic: 'lea', operands: 'Gv,M', hasModRM: true },
  
  // MOV from segment register
  0x8E: { mnemonic: 'mov', operands: 'Sw,Ew', hasModRM: true }, // MOV Sreg, r/m16
  
  // Group 1A (POP)
  0x8F: { mnemonic: 'group1a', operands: 'Ev', hasModRM: true },
  
  // XCHG with rAX / NOP
  0x90: { mnemonic: 'nop', operands: '' }, // xchg eax,eax
  0x91: { mnemonic: 'xchg', operands: 'rCX,rAX' },
  0x92: { mnemonic: 'xchg', operands: 'rDX,rAX' },
  0x93: { mnemonic: 'xchg', operands: 'rBX,rAX' },
  0x94: { mnemonic: 'xchg', operands: 'rSP,rAX' },
  0x95: { mnemonic: 'xchg', operands: 'rBP,rAX' },
  0x96: { mnemonic: 'xchg', operands: 'rSI,rAX' },
  0x97: { mnemonic: 'xchg', operands: 'rDI,rAX' },
  
  // CBW/CWDE/CDQE
  0x98: { mnemonic: 'cbw', operands: '' }, // AL->AX, AX->EAX, EAX->RAX
  0x99: { mnemonic: 'cwd', operands: '' }, // AX->DX:AX, EAX->EDX:EAX, RAX->RDX:RAX
  
  // PUSHF/POPF
  0x9C: { mnemonic: 'pushf', operands: '' },
  0x9D: { mnemonic: 'popf', operands: '' },
  
  // SAHF/LAHF
  0x9E: { mnemonic: 'sahf', operands: '' },
  0x9F: { mnemonic: 'lahf', operands: '' },
  
  // MOV AL/AX/EAX/RAX with memory offset
  0xA0: { mnemonic: 'mov', operands: 'AL,Ob', immediateSize: 8 },
  0xA1: { mnemonic: 'mov', operands: 'rAX,Ov', immediateSize: 8 },
  0xA2: { mnemonic: 'mov', operands: 'Ob,AL', immediateSize: 8 },
  0xA3: { mnemonic: 'mov', operands: 'Ov,rAX', immediateSize: 8 },
  
  // String operations
  0xA4: { mnemonic: 'movsb', operands: '' },
  0xA5: { mnemonic: 'movs', operands: '' }, // movsw/movsd/movsq
  0xA6: { mnemonic: 'cmpsb', operands: '' },
  0xA7: { mnemonic: 'cmps', operands: '' }, // cmpsw/cmpsd/cmpsq
  0xA8: { mnemonic: 'test', operands: 'AL,Ib', immediateSize: 1 },
  0xA9: { mnemonic: 'test', operands: 'rAX,Iz', immediateSize: 4 },
  0xAA: { mnemonic: 'stosb', operands: '' },
  0xAB: { mnemonic: 'stos', operands: '' }, // stosw/stosd/stosq
  0xAC: { mnemonic: 'lodsb', operands: '' },
  0xAD: { mnemonic: 'lods', operands: '' }, // lodsw/lodsd/lodsq
  0xAE: { mnemonic: 'scasb', operands: '' },
  0xAF: { mnemonic: 'scas', operands: '' }, // scasw/scasd/scasq
  
  // MOV immediate
  0xB0: { mnemonic: 'mov', operands: 'AL,Ib', immediateSize: 1 },
  0xB1: { mnemonic: 'mov', operands: 'CL,Ib', immediateSize: 1 },
  0xB2: { mnemonic: 'mov', operands: 'DL,Ib', immediateSize: 1 },
  0xB3: { mnemonic: 'mov', operands: 'BL,Ib', immediateSize: 1 },
  0xB4: { mnemonic: 'mov', operands: 'AH,Ib', immediateSize: 1 },
  0xB5: { mnemonic: 'mov', operands: 'CH,Ib', immediateSize: 1 },
  0xB6: { mnemonic: 'mov', operands: 'DH,Ib', immediateSize: 1 },
  0xB7: { mnemonic: 'mov', operands: 'BH,Ib', immediateSize: 1 },
  0xB8: { mnemonic: 'mov', operands: 'rAX,Iv', immediateSize: 4 },
  0xB9: { mnemonic: 'mov', operands: 'rCX,Iv', immediateSize: 4 },
  0xBA: { mnemonic: 'mov', operands: 'rDX,Iv', immediateSize: 4 },
  0xBB: { mnemonic: 'mov', operands: 'rBX,Iv', immediateSize: 4 },
  0xBC: { mnemonic: 'mov', operands: 'rSP,Iv', immediateSize: 4 },
  0xBD: { mnemonic: 'mov', operands: 'rBP,Iv', immediateSize: 4 },
  0xBE: { mnemonic: 'mov', operands: 'rSI,Iv', immediateSize: 4 },
  0xBF: { mnemonic: 'mov', operands: 'rDI,Iv', immediateSize: 4 },
  
  // Group 2 (shift/rotate) with immediate
  0xC0: { mnemonic: 'group2', operands: 'Eb,Ib', hasModRM: true, immediateSize: 1 },
  0xC1: { mnemonic: 'group2', operands: 'Ev,Ib', hasModRM: true, immediateSize: 1 },
  
  // RET
  0xC2: { mnemonic: 'ret', operands: 'Iw', immediateSize: 2 },
  0xC3: { mnemonic: 'ret', operands: '' },
  
  // MOV immediate to r/m
  0xC6: { mnemonic: 'mov', operands: 'Eb,Ib', hasModRM: true, immediateSize: 1 },
  0xC7: { mnemonic: 'mov', operands: 'Ev,Iz', hasModRM: true, immediateSize: 4 },
  
  // ENTER/LEAVE
  0xC8: { mnemonic: 'enter', operands: 'Iw,Ib', immediateSize: 3 }, // 2 bytes + 1 byte
  0xC9: { mnemonic: 'leave', operands: '' },
  
  // RETF (far return)
  0xCA: { mnemonic: 'retf', operands: 'Iw', immediateSize: 2 },
  0xCB: { mnemonic: 'retf', operands: '' },
  
  // INT
  0xCC: { mnemonic: 'int3', operands: '' },
  0xCD: { mnemonic: 'int', operands: 'Ib', immediateSize: 1 },
  
  // INTO (Interrupt on overflow - invalid in 64-bit mode)
  0xCE: { mnemonic: 'into', operands: '' },
  
  // IRET
  0xCF: { mnemonic: 'iret', operands: '' },
  
  // Group 2 (shift/rotate) with 1 or CL
  0xD0: { mnemonic: 'group2', operands: 'Eb,1', hasModRM: true },
  0xD1: { mnemonic: 'group2', operands: 'Ev,1', hasModRM: true },
  0xD2: { mnemonic: 'group2', operands: 'Eb,CL', hasModRM: true },
  0xD3: { mnemonic: 'group2', operands: 'Ev,CL', hasModRM: true },
  
  // LOOP instructions
  0xE0: { mnemonic: 'loopne', operands: 'Jb', immediateSize: 1 },
  0xE1: { mnemonic: 'loope', operands: 'Jb', immediateSize: 1 },
  0xE2: { mnemonic: 'loop', operands: 'Jb', immediateSize: 1 },
  0xE3: { mnemonic: 'jcxz', operands: 'Jb', immediateSize: 1 }, // JRCXZ in 64-bit mode
  
  // IN/OUT with immediate port
  0xE4: { mnemonic: 'in', operands: 'AL,Ib', immediateSize: 1 },
  0xE5: { mnemonic: 'in', operands: 'eAX,Ib', immediateSize: 1 },
  0xE6: { mnemonic: 'out', operands: 'Ib,AL', immediateSize: 1 },
  0xE7: { mnemonic: 'out', operands: 'Ib,eAX', immediateSize: 1 },
  
  // CALL/JMP
  0xE8: { mnemonic: 'call', operands: 'Jz', immediateSize: 4 },
  0xE9: { mnemonic: 'jmp', operands: 'Jz', immediateSize: 4 },
  0xEA: { mnemonic: 'jmpf', operands: 'Ap', immediateSize: 6 }, // Far jump (invalid in 64-bit)
  0xEB: { mnemonic: 'jmp', operands: 'Jb', immediateSize: 1 },
  
  // IN/OUT with DX port
  0xEC: { mnemonic: 'in', operands: 'AL,DX' },
  0xED: { mnemonic: 'in', operands: 'eAX,DX' },
  0xEE: { mnemonic: 'out', operands: 'DX,AL' },
  0xEF: { mnemonic: 'out', operands: 'DX,eAX' },
  
  // Prefix bytes (Lock and Repeat)
  0xF0: { mnemonic: 'lock', operands: '' }, // LOCK prefix
  0xF2: { mnemonic: 'repne', operands: '' }, // REPNE/REPNZ prefix
  0xF3: { mnemonic: 'rep', operands: '' }, // REP/REPE/REPZ prefix
  
  // HLT and other control
  0xF4: { mnemonic: 'hlt', operands: '' },
  0xF5: { mnemonic: 'cmc', operands: '' }, // Complement Carry Flag
  
  // Group 3 (unary operations) - 0xF6, 0xF7
  0xF6: { mnemonic: 'group3', operands: 'Eb', hasModRM: true },
  0xF7: { mnemonic: 'group3', operands: 'Ev', hasModRM: true },
  
  // Flag operations
  0xF8: { mnemonic: 'clc', operands: '' }, // Clear Carry Flag
  0xF9: { mnemonic: 'stc', operands: '' }, // Set Carry Flag
  0xFA: { mnemonic: 'cli', operands: '' }, // Clear Interrupt Flag
  0xFB: { mnemonic: 'sti', operands: '' }, // Set Interrupt Flag
  0xFC: { mnemonic: 'cld', operands: '' }, // Clear Direction Flag
  0xFD: { mnemonic: 'std', operands: '' }, // Set Direction Flag
  
  // Group 4 (INC/DEC byte) - 0xFE
  0xFE: { mnemonic: 'group4', operands: 'Eb', hasModRM: true },
  
  // Group 5 (INC/DEC/CALL/JMP/PUSH) - 0xFF
  0xFF: { mnemonic: 'group5', operands: 'Ev', hasModRM: true },
};

/** 双字节操作码表 (0x0F前缀) */
export const OPCODE_MAP_2BYTE: { [key: number]: OpcodeInfo } = {
  // SYSCALL/SYSRET/UD2
  0x05: { mnemonic: 'syscall', operands: '' },
  0x07: { mnemonic: 'sysret', operands: '' },
  0x0B: { mnemonic: 'ud2', operands: '' }, // Undefined instruction
  
  // Multi-byte NOP (for alignment)
  0x1F: { mnemonic: 'nop', operands: 'Ev', hasModRM: true },
  
  // RDTSC
  0x31: { mnemonic: 'rdtsc', operands: '' },
  
  // Conditional moves (0x40-0x4F)
  0x40: { mnemonic: 'cmovo', operands: 'Gv,Ev', hasModRM: true },
  0x41: { mnemonic: 'cmovno', operands: 'Gv,Ev', hasModRM: true },
  0x42: { mnemonic: 'cmovb', operands: 'Gv,Ev', hasModRM: true },
  0x43: { mnemonic: 'cmovnb', operands: 'Gv,Ev', hasModRM: true },
  0x44: { mnemonic: 'cmovz', operands: 'Gv,Ev', hasModRM: true },
  0x45: { mnemonic: 'cmovnz', operands: 'Gv,Ev', hasModRM: true },
  0x46: { mnemonic: 'cmovbe', operands: 'Gv,Ev', hasModRM: true },
  0x47: { mnemonic: 'cmova', operands: 'Gv,Ev', hasModRM: true },
  0x48: { mnemonic: 'cmovs', operands: 'Gv,Ev', hasModRM: true },
  0x49: { mnemonic: 'cmovns', operands: 'Gv,Ev', hasModRM: true },
  0x4A: { mnemonic: 'cmovp', operands: 'Gv,Ev', hasModRM: true },
  0x4B: { mnemonic: 'cmovnp', operands: 'Gv,Ev', hasModRM: true },
  0x4C: { mnemonic: 'cmovl', operands: 'Gv,Ev', hasModRM: true },
  0x4D: { mnemonic: 'cmovge', operands: 'Gv,Ev', hasModRM: true },
  0x4E: { mnemonic: 'cmovle', operands: 'Gv,Ev', hasModRM: true },
  0x4F: { mnemonic: 'cmovg', operands: 'Gv,Ev', hasModRM: true },
  
  // Conditional jumps (32-bit offset) (0x80-0x8F)
  0x80: { mnemonic: 'jo', operands: 'Jz', immediateSize: 4 },
  0x81: { mnemonic: 'jno', operands: 'Jz', immediateSize: 4 },
  0x82: { mnemonic: 'jb', operands: 'Jz', immediateSize: 4 },
  0x83: { mnemonic: 'jnb', operands: 'Jz', immediateSize: 4 },
  0x84: { mnemonic: 'jz', operands: 'Jz', immediateSize: 4 },
  0x85: { mnemonic: 'jnz', operands: 'Jz', immediateSize: 4 },
  0x86: { mnemonic: 'jbe', operands: 'Jz', immediateSize: 4 },
  0x87: { mnemonic: 'ja', operands: 'Jz', immediateSize: 4 },
  0x88: { mnemonic: 'js', operands: 'Jz', immediateSize: 4 },
  0x89: { mnemonic: 'jns', operands: 'Jz', immediateSize: 4 },
  0x8A: { mnemonic: 'jp', operands: 'Jz', immediateSize: 4 },
  0x8B: { mnemonic: 'jnp', operands: 'Jz', immediateSize: 4 },
  0x8C: { mnemonic: 'jl', operands: 'Jz', immediateSize: 4 },
  0x8D: { mnemonic: 'jge', operands: 'Jz', immediateSize: 4 },
  0x8E: { mnemonic: 'jle', operands: 'Jz', immediateSize: 4 },
  0x8F: { mnemonic: 'jg', operands: 'Jz', immediateSize: 4 },
  
  // SETcc instructions (0x90-0x9F)
  0x90: { mnemonic: 'seto', operands: 'Eb', hasModRM: true },
  0x91: { mnemonic: 'setno', operands: 'Eb', hasModRM: true },
  0x92: { mnemonic: 'setb', operands: 'Eb', hasModRM: true },
  0x93: { mnemonic: 'setnb', operands: 'Eb', hasModRM: true },
  0x94: { mnemonic: 'setz', operands: 'Eb', hasModRM: true },
  0x95: { mnemonic: 'setnz', operands: 'Eb', hasModRM: true },
  0x96: { mnemonic: 'setbe', operands: 'Eb', hasModRM: true },
  0x97: { mnemonic: 'seta', operands: 'Eb', hasModRM: true },
  0x98: { mnemonic: 'sets', operands: 'Eb', hasModRM: true },
  0x99: { mnemonic: 'setns', operands: 'Eb', hasModRM: true },
  0x9A: { mnemonic: 'setp', operands: 'Eb', hasModRM: true },
  0x9B: { mnemonic: 'setnp', operands: 'Eb', hasModRM: true },
  0x9C: { mnemonic: 'setl', operands: 'Eb', hasModRM: true },
  0x9D: { mnemonic: 'setge', operands: 'Eb', hasModRM: true },
  0x9E: { mnemonic: 'setle', operands: 'Eb', hasModRM: true },
  0x9F: { mnemonic: 'setg', operands: 'Eb', hasModRM: true },
  
  // CPUID
  0xA2: { mnemonic: 'cpuid', operands: '' },
  
  // BT/BTS/BTR/BTC - Bit test
  0xA3: { mnemonic: 'bt', operands: 'Ev,Gv', hasModRM: true },
  0xAB: { mnemonic: 'bts', operands: 'Ev,Gv', hasModRM: true },
  0xB3: { mnemonic: 'btr', operands: 'Ev,Gv', hasModRM: true },
  0xBB: { mnemonic: 'btc', operands: 'Ev,Gv', hasModRM: true },
  
  // SHLD/SHRD - Double precision shift
  0xA4: { mnemonic: 'shld', operands: 'Ev,Gv,Ib', hasModRM: true, immediateSize: 1 },
  0xA5: { mnemonic: 'shld', operands: 'Ev,Gv,CL', hasModRM: true },
  0xAC: { mnemonic: 'shrd', operands: 'Ev,Gv,Ib', hasModRM: true, immediateSize: 1 },
  0xAD: { mnemonic: 'shrd', operands: 'Ev,Gv,CL', hasModRM: true },
  
  // IMUL
  0xAF: { mnemonic: 'imul', operands: 'Gv,Ev', hasModRM: true },
  
  // CMPXCHG
  0xB0: { mnemonic: 'cmpxchg', operands: 'Eb,Gb', hasModRM: true },
  0xB1: { mnemonic: 'cmpxchg', operands: 'Ev,Gv', hasModRM: true },
  
  // MOVZX
  0xB6: { mnemonic: 'movzx', operands: 'Gv,Eb', hasModRM: true },
  0xB7: { mnemonic: 'movzx', operands: 'Gv,Ew', hasModRM: true },
  
  // BSF/BSR - Bit scan
  0xBC: { mnemonic: 'bsf', operands: 'Gv,Ev', hasModRM: true },
  0xBD: { mnemonic: 'bsr', operands: 'Gv,Ev', hasModRM: true },
  
  // MOVSX
  0xBE: { mnemonic: 'movsx', operands: 'Gv,Eb', hasModRM: true },
  0xBF: { mnemonic: 'movsx', operands: 'Gv,Ew', hasModRM: true },
  
  // XADD
  0xC0: { mnemonic: 'xadd', operands: 'Eb,Gb', hasModRM: true },
  0xC1: { mnemonic: 'xadd', operands: 'Ev,Gv', hasModRM: true },
  
  // BSWAP
  0xC8: { mnemonic: 'bswap', operands: 'rAX' },
  0xC9: { mnemonic: 'bswap', operands: 'rCX' },
  0xCA: { mnemonic: 'bswap', operands: 'rDX' },
  0xCB: { mnemonic: 'bswap', operands: 'rBX' },
  0xCC: { mnemonic: 'bswap', operands: 'rSP' },
  0xCD: { mnemonic: 'bswap', operands: 'rBP' },
  0xCE: { mnemonic: 'bswap', operands: 'rSI' },
  0xCF: { mnemonic: 'bswap', operands: 'rDI' },
};

/** ALU Group 1 指令助记符 (通过ModR/M.reg选择) */
export const ALU_GROUP1: string[] = [
  'add', 'or', 'adc', 'sbb', 'and', 'sub', 'xor', 'cmp'
];

/** Group 1A 指令助记符 (opcode 0x8F) */
export const GROUP_1A: string[] = [
  'pop', 'invalid', 'invalid', 'invalid', 'invalid', 'invalid', 'invalid', 'invalid'
];

/** Group 2 指令助记符 (shift/rotate) */
export const GROUP_2: string[] = [
  'rol', 'ror', 'rcl', 'rcr', 'shl', 'shr', 'sal', 'sar'
];

/** Group 3 指令助记符 (unary operations) */
export const GROUP_3: string[] = [
  'test', 'test', 'not', 'neg', 'mul', 'imul', 'div', 'idiv'
];

/** Group 4 指令助记符 (INC/DEC byte) */
export const GROUP_4: string[] = [
  'inc', 'dec', 'invalid', 'invalid', 'invalid', 'invalid', 'invalid', 'invalid'
];

/** Group 5 指令助记符 (indirect calls/jumps) */
export const GROUP_5: string[] = [
  'inc', 'dec', 'call', 'call', 'jmp', 'jmp', 'push', 'invalid'
];
