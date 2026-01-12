/**
 * x64反汇编器测试
 */

import { X64Disassembler } from '../src';

const disasm = new X64Disassembler();

interface TestCase {
  name: string;
  bytes: number[];
  expected: string;
}

const testCases: TestCase[] = [
  {
    name: 'MOV rbx, rax',
    bytes: [0x48, 0x89, 0xC3],
    expected: 'mov'
  },
  {
    name: 'PUSH rax',
    bytes: [0x50],
    expected: 'push'
  },
  {
    name: 'POP rax',
    bytes: [0x58],
    expected: 'pop'
  },
  {
    name: 'ADD rbx, rax',
    bytes: [0x48, 0x01, 0xC3],
    expected: 'add'
  },
  {
    name: 'SUB rax, rbx',
    bytes: [0x48, 0x29, 0xD8],
    expected: 'sub'
  },
  {
    name: 'XOR rax, rax',
    bytes: [0x48, 0x31, 0xC0],
    expected: 'xor'
  },
  {
    name: 'MOV eax, 1',
    bytes: [0xB8, 0x01, 0x00, 0x00, 0x00],
    expected: 'mov'
  },
  {
    name: 'JZ short',
    bytes: [0x74, 0x05],
    expected: 'jz'
  },
  {
    name: 'JMP short',
    bytes: [0xEB, 0x03],
    expected: 'jmp'
  },
  {
    name: 'CALL relative',
    bytes: [0xE8, 0x00, 0x00, 0x00, 0x00],
    expected: 'call'
  },
  {
    name: 'RET',
    bytes: [0xC3],
    expected: 'ret'
  },
  {
    name: 'NOP',
    bytes: [0x90],
    expected: 'nop'
  },
  {
    name: 'INT3',
    bytes: [0xCC],
    expected: 'int3'
  },
  {
    name: 'CMP rax, rbx',
    bytes: [0x48, 0x39, 0xD8],
    expected: 'cmp'
  },
  {
    name: 'TEST rax, rax',
    bytes: [0x48, 0x85, 0xC0],
    expected: 'test'
  },
  {
    name: 'MOV rax, [rax]',
    bytes: [0x48, 0x8B, 0x00],
    expected: 'mov'
  },
  {
    name: 'MOV rax, [rbp+8]',
    bytes: [0x48, 0x8B, 0x45, 0x08],
    expected: 'mov'
  },
  {
    name: 'SUB rsp, 0x20',
    bytes: [0x48, 0x83, 0xEC, 0x20],
    expected: 'sub'
  },
  {
    name: 'AND rax, rbx',
    bytes: [0x48, 0x21, 0xD8],
    expected: 'and'
  },
  {
    name: 'OR rax, rbx',
    bytes: [0x48, 0x09, 0xD8],
    expected: 'or'
  },
];

console.log('=== x64 Disassembler 测试 ===\n');

let passed = 0;
let failed = 0;

testCases.forEach((test, index) => {
  const result = disasm.disassembleOne(test.bytes, 0);
  
  if (result && result.mnemonic === test.expected) {
    console.log(`✓ 测试 ${index + 1}: ${test.name}`);
    console.log(`  机器码: ${test.bytes.map(b => b.toString(16).padStart(2, '0')).join(' ')}`);
    console.log(`  结果: ${result.instruction}`);
    passed++;
  } else {
    console.log(`✗ 测试 ${index + 1}: ${test.name}`);
    console.log(`  机器码: ${test.bytes.map(b => b.toString(16).padStart(2, '0')).join(' ')}`);
    console.log(`  期望: ${test.expected}`);
    console.log(`  实际: ${result ? result.mnemonic : 'null'}`);
    if (result) {
      console.log(`  完整指令: ${result.instruction}`);
    }
    failed++;
  }
  console.log();
});

console.log('=== 测试总结 ===');
console.log(`通过: ${passed}/${testCases.length}`);
console.log(`失败: ${failed}/${testCases.length}`);
console.log(`成功率: ${((passed / testCases.length) * 100).toFixed(2)}%`);

if (failed === 0) {
  console.log('\n✓ 所有测试通过!');
} else {
  console.log('\n✗ 有测试失败，请检查实现。');
}

// ===== 实际汇编代码测试 =====
console.log('\n\n=== 实际汇编代码测试 ===');
console.log('测试来自真实二进制文件的函数序言代码\n');

// 真实的函数序言代码片段
const realCode = [
  0x41, 0x83, 0xF8, 0x03,              // cmp r8d, 3
  0x0F, 0x86, 0xF8, 0xD1, 0x00, 0x00,  // jbe +0xD1F8
  0x48, 0x89, 0x5C, 0x24, 0x10,        // mov [rsp+10h], rbx
  0x55,                                // push rbp
  0x56,                                // push rsi
  0x57,                                // push rdi
  0x41, 0x56,                          // push r14
  0x41, 0x57,                          // push r15
  0x48, 0x8B, 0xEC,                    // mov rbp, rsp
  0x48, 0x83, 0xEC, 0x20,              // sub rsp, 20h
];

const startAddress = 0x140946870;
const instructions = disasm.disassemble(realCode, startAddress, 20);

console.log('地址          字节码                    指令');
console.log('------------------------------------------------------------');
instructions.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});

console.log('\n=== 验证关键指令 ===');
const expectedInstructions = [
  { index: 0, mnemonic: 'cmp', desc: 'CMP r8d, 3' },
  { index: 1, mnemonic: 'jbe', desc: 'JBE (条件跳转)' },
  { index: 2, mnemonic: 'mov', desc: 'MOV [rsp+10h], rbx' },
  { index: 3, mnemonic: 'push', desc: 'PUSH rbp' },
  { index: 4, mnemonic: 'push', desc: 'PUSH rsi' },
  { index: 5, mnemonic: 'push', desc: 'PUSH rdi' },
  { index: 6, mnemonic: 'push', desc: 'PUSH r14' },
  { index: 7, mnemonic: 'push', desc: 'PUSH r15' },
  { index: 8, mnemonic: 'mov', desc: 'MOV rbp, rsp' },
  { index: 9, mnemonic: 'sub', desc: 'SUB rsp, 20h' },
];

let realTestPassed = 0;
let realTestFailed = 0;

expectedInstructions.forEach(expected => {
  const instr = instructions[expected.index];
  if (instr && instr.mnemonic === expected.mnemonic) {
    console.log(`✓ ${expected.desc}: ${instr.instruction}`);
    realTestPassed++;
  } else {
    console.log(`✗ ${expected.desc}: 期望 ${expected.mnemonic}, 实际 ${instr ? instr.mnemonic : 'null'}`);
    realTestFailed++;
  }
});

console.log(`\n实际代码测试: ${realTestPassed}/${expectedInstructions.length} 通过`);

if (realTestFailed === 0) {
  console.log('✓ 实际汇编代码测试全部通过!');
} else {
  console.log(`✗ ${realTestFailed} 个测试失败`);
}

// ===== 多字节 NOP 测试 =====
console.log('\n\n=== 多字节 NOP 指令测试 ===');

const nopTests = [
  {
    name: '8字节 NOP (SIB寻址)',
    bytes: [0x0F, 0x1F, 0x84, 0x00, 0x00, 0x00, 0x00, 0x00],
    address: 0x1409468A8,
    expectedMnemonic: 'nop',
    expectedLength: 8
  },
  {
    name: '3字节 NOP',
    bytes: [0x0F, 0x1F, 0x00],
    address: 0x100,
    expectedMnemonic: 'nop',
    expectedLength: 3
  },
  {
    name: '4字节 NOP',
    bytes: [0x0F, 0x1F, 0x40, 0x00],
    address: 0x200,
    expectedMnemonic: 'nop',
    expectedLength: 4
  }
];

nopTests.forEach((test, index) => {
  const result = disasm.disassembleOne(test.bytes, test.address);
  
  console.log(`\n测试 ${index + 1}: ${test.name}`);
  console.log(`  机器码: ${test.bytes.map(b => b.toString(16).padStart(2, '0')).join(' ')}`);
  
  if (result) {
    console.log(`  反汇编: ${result.instruction}`);
    
    if (result.mnemonic === test.expectedMnemonic && result.length === test.expectedLength) {
      console.log(`  ✓ 通过 (长度: ${result.length} 字节)`);
    } else {
      console.log(`  ✗ 失败`);
      if (result.mnemonic !== test.expectedMnemonic) {
        console.log(`    期望助记符: ${test.expectedMnemonic}, 实际: ${result.mnemonic}`);
      }
      if (result.length !== test.expectedLength) {
        console.log(`    期望长度: ${test.expectedLength}, 实际: ${result.length}`);
      }
    }
  } else {
    console.log('  ✗ 反汇编失败');
  }
});

console.log('\n✓ 多字节 NOP 测试完成');

// ===== 立即数指令测试 =====
console.log('\n\n=== 立即数 ALU 指令测试 ===');

const immediateTests = [
  {
    name: 'AND eax, 0x3FF',
    bytes: [0x25, 0xFF, 0x03, 0x00, 0x00],
    address: 0x1409468B7,
    expectedMnemonic: 'and',
    expectedLength: 5
  },
  {
    name: 'OR eax, 0x100',
    bytes: [0x0D, 0x00, 0x01, 0x00, 0x00],
    address: 0x100,
    expectedMnemonic: 'or',
    expectedLength: 5
  },
  {
    name: 'XOR eax, 0x200',
    bytes: [0x35, 0x00, 0x02, 0x00, 0x00],
    address: 0x200,
    expectedMnemonic: 'xor',
    expectedLength: 5
  },
  {
    name: 'CMP eax, 0x10',
    bytes: [0x3D, 0x10, 0x00, 0x00, 0x00],
    address: 0x300,
    expectedMnemonic: 'cmp',
    expectedLength: 5
  },
  {
    name: 'SUB eax, 0x50',
    bytes: [0x2D, 0x50, 0x00, 0x00, 0x00],
    address: 0x400,
    expectedMnemonic: 'sub',
    expectedLength: 5
  },
  {
    name: 'ADD eax, 0x42',
    bytes: [0x05, 0x42, 0x00, 0x00, 0x00],
    address: 0x500,
    expectedMnemonic: 'add',
    expectedLength: 5
  },
  {
    name: 'AND al, 0xFF',
    bytes: [0x24, 0xFF],
    address: 0x600,
    expectedMnemonic: 'and',
    expectedLength: 2
  },
  {
    name: 'CMP al, 0x20',
    bytes: [0x3C, 0x20],
    address: 0x700,
    expectedMnemonic: 'cmp',
    expectedLength: 2
  }
];

immediateTests.forEach((test, index) => {
  const result = disasm.disassembleOne(test.bytes, test.address);
  
  console.log(`\n测试 ${index + 1}: ${test.name}`);
  console.log(`  机器码: ${test.bytes.map(b => b.toString(16).padStart(2, '0')).join(' ')}`);
  
  if (result) {
    console.log(`  反汇编: ${result.instruction}`);
    
    if (result.mnemonic === test.expectedMnemonic && result.length === test.expectedLength) {
      console.log(`  ✓ 通过`);
    } else {
      console.log(`  ✗ 失败`);
      if (result.mnemonic !== test.expectedMnemonic) {
        console.log(`    期望助记符: ${test.expectedMnemonic}, 实际: ${result.mnemonic}`);
      }
      if (result.length !== test.expectedLength) {
        console.log(`    期望长度: ${test.expectedLength}, 实际: ${result.length}`);
      }
    }
  } else {
    console.log('  ✗ 反汇编失败');
  }
});

console.log('\n✓ 立即数指令测试完成');

// ===== Group 5 指令测试 (INC/DEC/CALL/JMP/PUSH) =====
console.log('\n\n=== Group 5 指令测试 (间接跳转/调用) ===');

const group5Tests = [
  {
    name: 'JMP rax',
    bytes: [0xFF, 0xE0],
    address: 0x1409468CB,
    expectedMnemonic: 'jmp',
    expectedLength: 2
  },
  {
    name: 'JMP [rax]',
    bytes: [0xFF, 0x20],
    address: 0x100,
    expectedMnemonic: 'jmp',
    expectedLength: 2
  },
  {
    name: 'CALL rax',
    bytes: [0xFF, 0xD0],
    address: 0x200,
    expectedMnemonic: 'call',
    expectedLength: 2
  },
  {
    name: 'CALL [rax+8]',
    bytes: [0xFF, 0x50, 0x08],
    address: 0x300,
    expectedMnemonic: 'call',
    expectedLength: 3
  },
  {
    name: 'PUSH rbx',
    bytes: [0xFF, 0xF3],
    address: 0x400,
    expectedMnemonic: 'push',
    expectedLength: 2
  },
  {
    name: 'INC eax',
    bytes: [0xFF, 0xC0],
    address: 0x500,
    expectedMnemonic: 'inc',
    expectedLength: 2
  },
  {
    name: 'DEC edx',
    bytes: [0xFF, 0xCA],
    address: 0x600,
    expectedMnemonic: 'dec',
    expectedLength: 2
  },
  {
    name: 'INC dword ptr [rax]',
    bytes: [0xFF, 0x00],
    address: 0x700,
    expectedMnemonic: 'inc',
    expectedLength: 2
  }
];

group5Tests.forEach((test, index) => {
  const result = disasm.disassembleOne(test.bytes, test.address);
  
  console.log(`\n测试 ${index + 1}: ${test.name}`);
  console.log(`  机器码: ${test.bytes.map(b => b.toString(16).padStart(2, '0')).join(' ')}`);
  
  if (result) {
    console.log(`  反汇编: ${result.instruction}`);
    
    if (result.mnemonic === test.expectedMnemonic && result.length === test.expectedLength) {
      console.log(`  ✓ 通过`);
    } else {
      console.log(`  ✗ 失败`);
      if (result.mnemonic !== test.expectedMnemonic) {
        console.log(`    期望助记符: ${test.expectedMnemonic}, 实际: ${result.mnemonic}`);
      }
      if (result.length !== test.expectedLength) {
        console.log(`    期望长度: ${test.expectedLength}, 实际: ${result.length}`);
      }
    }
  } else {
    console.log('  ✗ 反汇编失败');
  }
});

console.log('\n✓ Group 5 指令测试完成');


// =========================
// IMUL 三操作数指令测试
// =========================

console.log('\n\n=== IMUL 三操作数指令测试 ===\n');

const imulTests = [
  {
    name: 'IMUL ecx, [rax+310h], 0AC1D9900h',
    bytes: [0x69, 0x88, 0x10, 0x03, 0x00, 0x00, 0x00, 0x99, 0x1D, 0xAC],
    address: 0x140946914,
    expected: 'imul ecx, dword ptr [rax+0x310], 0xac1d9900',
    expectedLength: 10
  },
  {
    name: 'IMUL eax, ebx, 100h',
    bytes: [0x69, 0xC3, 0x00, 0x01, 0x00, 0x00],
    expected: 'imul eax, ebx, 0x100',
    expectedLength: 6
  },
  {
    name: 'IMUL edx, [rcx], 200h',
    bytes: [0x69, 0x11, 0x00, 0x02, 0x00, 0x00],
    expected: 'imul edx, dword ptr [rcx], 0x200',
    expectedLength: 6
  },
  {
    name: 'IMUL r8d, [rax], 0FFFFFFFFh',
    bytes: [0x44, 0x69, 0x00, 0xFF, 0xFF, 0xFF, 0xFF],
    expected: 'imul r8d, dword ptr [rax], 0xffffffff',
    expectedLength: 7
  },
  {
    name: 'IMUL eax, ebx, 10 (单字节立即数)',
    bytes: [0x6B, 0xC3, 0x10],
    expected: 'imul eax, ebx, 0x10',
    expectedLength: 3
  },
  {
    name: 'IMUL ecx, [rsp+8], 5',
    bytes: [0x6B, 0x4C, 0x24, 0x08, 0x05],
    expected: 'imul ecx, dword ptr [rsp+0x8], 0x5',
    expectedLength: 5
  },
  {
    name: 'IMUL eax, ebx (双操作数)',
    bytes: [0x0F, 0xAF, 0xC3],
    expected: 'imul eax, ebx',
    expectedLength: 3
  },
  {
    name: 'IMUL rax, rbx (64位双操作数)',
    bytes: [0x48, 0x0F, 0xAF, 0xC3],
    expected: 'imul rax, rbx',
    expectedLength: 4
  }
];

imulTests.forEach((test, idx) => {
  const address = test.address || 0;
  const result = disasm.disassembleOne(test.bytes, address);
  const machineCode = test.bytes.map(b => b.toString(16).padStart(2, '0')).join(' ');
  
  console.log(`测试 ${idx + 1}: ${test.name}`);
  console.log(`  机器码: ${machineCode}`);
  
  if (result) {
    const instruction = `${result.mnemonic} ${result.operands}`.trim().toLowerCase();
    const expectedInstr = test.expected.toLowerCase();
    
    console.log(`  反汇编: ${result.mnemonic} ${result.operands}`.trim());
    
    if (instruction === expectedInstr && result.length === test.expectedLength) {
      console.log(`  ✓ 通过 (长度: ${result.length} 字节)\n`);
    } else {
      console.log(`  ✗ 失败`);
      if (instruction !== expectedInstr) {
        console.log(`    期望: ${test.expected}`);
        console.log(`    实际: ${result.mnemonic} ${result.operands}`.trim());
      }
      if (result.length !== test.expectedLength) {
        console.log(`    期望长度: ${test.expectedLength}, 实际: ${result.length}`);
      }
      console.log();
    }
  } else {
    console.log('  ✗ 反汇编失败\n');
  }
});

console.log('✓ IMUL 指令测试完成');

