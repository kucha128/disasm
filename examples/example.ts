/**
 * x64反汇编器使用示例
 */

import { X64Disassembler } from '../src';

// 创建反汇编器实例
const disasm = new X64Disassembler();

console.log('=== x64 Disassembler 示例 ===\n');

// 示例 1: 简单的 MOV 指令
console.log('示例 1: MOV 指令');
console.log('机器码: 48 89 C3 (mov rbx, rax)');
const code1 = [0x48, 0x89, 0xC3]; // mov rbx, rax
const result1 = disasm.disassembleOne(code1, 0x1000);
if (result1) {
  console.log(disasm.formatInstruction(result1));
}
console.log();

// 示例 2: PUSH/POP 指令
console.log('示例 2: PUSH/POP 指令');
const code2 = [
  0x50,       // push rax
  0x53,       // push rbx
  0x5B,       // pop rbx
  0x58,       // pop rax
];
console.log('机器码:', code2.map(b => b.toString(16).padStart(2, '0')).join(' '));
const instructions2 = disasm.disassemble(code2, 0x1000);
instructions2.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

// 示例 3: 算术指令
console.log('示例 3: 算术指令');
const code3 = [
  0x48, 0x01, 0xC3,  // add rbx, rax
  0x48, 0x29, 0xD8,  // sub rax, rbx
  0x48, 0x31, 0xC0,  // xor rax, rax
];
console.log('机器码:', code3.map(b => b.toString(16).padStart(2, '0')).join(' '));
const instructions3 = disasm.disassemble(code3, 0x2000);
instructions3.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

// 示例 4: MOV 立即数
console.log('示例 4: MOV 立即数');
const code4 = [
  0xB8, 0x01, 0x00, 0x00, 0x00,  // mov eax, 1
  0x48, 0xC7, 0xC0, 0xFF, 0x00, 0x00, 0x00,  // mov rax, 0xFF
  0x48, 0xB8, 0x00, 0x10, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, // mov rax, 0x1000
];
console.log('机器码:', code4.map(b => b.toString(16).padStart(2, '0')).join(' '));
const instructions4 = disasm.disassemble(code4, 0x3000);
instructions4.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

// 示例 5: 跳转指令
console.log('示例 5: 跳转指令');
const code5 = [
  0x74, 0x05,              // jz +5
  0xEB, 0x03,              // jmp +3
  0xE8, 0x00, 0x00, 0x00, 0x00,  // call +0
];
console.log('机器码:', code5.map(b => b.toString(16).padStart(2, '0')).join(' '));
const instructions5 = disasm.disassemble(code5, 0x4000);
instructions5.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

// 示例 6: 内存操作
console.log('示例 6: 内存操作');
const code6 = [
  0x48, 0x8B, 0x00,        // mov rax, qword ptr [rax]
  0x48, 0x8B, 0x45, 0x08,  // mov rax, qword ptr [rbp+0x8]
  0x48, 0x89, 0x4D, 0xF8,  // mov qword ptr [rbp-0x8], rcx
];
console.log('机器码:', code6.map(b => b.toString(16).padStart(2, '0')).join(' '));
const instructions6 = disasm.disassemble(code6, 0x5000);
instructions6.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

// 示例 7: 复杂函数序言/尾声
console.log('示例 7: 函数序言 (prologue)');
const prologue = [
  0x55,                    // push rbp
  0x48, 0x89, 0xE5,        // mov rbp, rsp
  0x48, 0x83, 0xEC, 0x20,  // sub rsp, 0x20
];
console.log('机器码:', prologue.map(b => b.toString(16).padStart(2, '0')).join(' '));
const prologueInstrs = disasm.disassemble(prologue, 0x6000);
prologueInstrs.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

console.log('示例 8: 函数尾声 (epilogue)');
const epilogue = [
  0x48, 0x89, 0xEC,        // mov rsp, rbp
  0x5D,                    // pop rbp
  0xC3,                    // ret
];
console.log('机器码:', epilogue.map(b => b.toString(16).padStart(2, '0')).join(' '));
const epilogueInstrs = disasm.disassemble(epilogue, 0x7000);
epilogueInstrs.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

// 示例 9: 比较和测试
console.log('示例 9: 比较和测试指令');
const code9 = [
  0x48, 0x39, 0xD8,        // cmp rax, rbx
  0x48, 0x85, 0xC0,        // test rax, rax
  0x75, 0xF8,              // jnz -8
];
console.log('机器码:', code9.map(b => b.toString(16).padStart(2, '0')).join(' '));
const instructions9 = disasm.disassemble(code9, 0x8000);
instructions9.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});
console.log();

// 示例 10: NOP 和其他简单指令
console.log('示例 10: 其他指令');
const code10 = [
  0x90,                    // nop
  0xCC,                    // int3
  0xC3,                    // ret
];
console.log('机器码:', code10.map(b => b.toString(16).padStart(2, '0')).join(' '));
const instructions10 = disasm.disassemble(code10, 0x9000);
instructions10.forEach(instr => {
  console.log(disasm.formatInstruction(instr));
});

console.log('\n=== 示例完成 ===');

