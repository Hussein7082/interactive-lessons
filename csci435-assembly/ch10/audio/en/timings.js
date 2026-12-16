window.TIMINGS = {
 "intro": {
  "dur": 10.536,
  "marks": {
   "sub": 2.563
  },
  "cues": [
   [
    0.1,
    "Week ten."
   ],
   [
    1.079,
    "Assembly language."
   ],
   [
    2.563,
    "Today, registers and flags: the tiny storage spaces inside the processor, and the single bits that report what just happened."
   ]
  ]
 },
 "why": {
  "dur": 22.824,
  "marks": {
   "ram": 4.998,
   "bus": 7.355,
   "regs": 10.115,
   "fast": 14.672,
   "few": 18.722
  },
  "cues": [
   [
    0.1,
    "Most of a processor's work is processing data."
   ],
   [
    3.266,
    "That data can live in memory, out here in RAM."
   ],
   [
    6.17,
    "But every trip across the data bus takes time."
   ],
   [
    8.839,
    "So the processor keeps a few storage locations inside the chip itself."
   ],
   [
    13.24,
    "These are registers."
   ],
   [
    14.672,
    "Data in a register can be processed without going back to memory."
   ],
   [
    18.722,
    "The catch is that only a limited number of them are built into the chip."
   ]
  ]
 },
 "groups": {
  "dur": 19.392,
  "marks": {
   "count": 2.314,
   "gen": 8.045,
   "data": 10.024,
   "ptr": 10.74,
   "idx": 11.652,
   "ctl": 13.097,
   "seg": 16.261
  },
  "cues": [
   [
    0.1,
    "In the IA-32 architecture there are ten thirty-two bit registers, and six sixteen bit ones."
   ],
   [
    6.183,
    "They fall into three groups."
   ],
   [
    8.045,
    "General registers, which split into data, pointer, and index registers."
   ],
   [
    13.097,
    "Control registers, which hold the flags."
   ],
   [
    16.04,
    "And segment registers."
   ],
   [
    17.719,
    "Let's take them one at a time."
   ]
  ]
 },
 "data": {
  "dur": 26.208,
  "marks": {
   "eax": 2.342,
   "ax": 5.037,
   "split": 8.396,
   "ah": 10.87,
   "al": 12.863,
   "val_ax": 19.79,
   "val_ah": 22.589,
   "val_al": 24.23
  },
  "cues": [
   [
    0.1,
    "Start with the four data registers."
   ],
   [
    2.342,
    "EAX is thirty-two bits wide."
   ],
   [
    5.037,
    "Its lower sixteen bits have their own name, AX."
   ],
   [
    8.396,
    "And AX splits again into two bytes: AH, the high byte, and AL, the low byte."
   ],
   [
    14.62,
    "Say EAX holds 12345678 in hex."
   ],
   [
    19.79,
    "Then AX is 5678, AH is 56, and AL is 78."
   ]
  ]
 },
 "jobs": {
  "dur": 21.888,
  "marks": {
   "four": 0.1,
   "j_ax": 5.349,
   "j_bx": 10.063,
   "j_cx": 13.305,
   "j_dx": 16.365
  },
  "cues": [
   [
    0.1,
    "BX, CX and DX are built the same way, and each has a usual job."
   ],
   [
    5.349,
    "AX is the accumulator, for input, output and most arithmetic."
   ],
   [
    10.063,
    "BX is the base, used in indexed addressing."
   ],
   [
    13.305,
    "CX is the counter: it holds the loop count."
   ],
   [
    16.365,
    "And DX is data."
   ],
   [
    17.967,
    "It works with AX when multiplying and dividing large values."
   ]
  ]
 },
 "q1": {
  "dur": 3.144,
  "marks": {},
  "cues": [
   [
    0.1,
    "Quick check."
   ],
   [
    1.183,
    "Read one piece of a register."
   ]
  ]
 },
 "pointer": {
  "dur": 31.464,
  "marks": {
   "eip": 2.34,
   "ip": 9.894,
   "step": 13.865,
   "jump": 18.631,
   "sp": 24.243,
   "bp": 27.329
  },
  "cues": [
   [
    0.1,
    "Next, the pointer registers: EIP, ESP and EBP, with sixteen bit right halves IP, SP and BP."
   ],
   [
    9.894,
    "The instruction pointer holds the offset of the next instruction to run."
   ],
   [
    13.865,
    "After each instruction it moves forward on its own."
   ],
   [
    16.873,
    "That gives sequential flow."
   ],
   [
    18.631,
    "A jump instruction changes it directly, which is how a program makes choices and repeats."
   ],
   [
    24.243,
    "The stack pointer gives the offset of the top of the stack."
   ],
   [
    27.329,
    "And the base pointer helps a subroutine reach the parameters passed to it."
   ]
  ]
 },
 "index": {
  "dur": 25.224,
  "marks": {
   "esi": 1.428,
   "si": 12.941,
   "di": 17.185,
   "copy": 21.521
  },
  "cues": [
   [
    0.1,
    "The index registers are ESI and EDI, with sixteen bit halves SI and DI."
   ],
   [
    6.157,
    "They're used for indexed addressing, and sometimes in addition and subtraction."
   ],
   [
    10.545,
    "Their names come from string operations."
   ],
   [
    12.941,
    "SI is the source index."
   ],
   [
    14.881,
    "It points into the string being read."
   ],
   [
    17.185,
    "DI is the destination index."
   ],
   [
    19.464,
    "It points to where the copy goes."
   ],
   [
    21.521,
    "As each character is copied, both move along together."
   ]
  ]
 },
 "alu": {
  "dur": 26.76,
  "marks": {
   "alu": 4.204,
   "src": 7.381,
   "flags": 10.831,
   "bit": 14.568,
   "set": 16.56,
   "clear": 18.735
  },
  "cues": [
   [
    0.1,
    "Now the flags."
   ],
   [
    1.469,
    "Every arithmetic or logic operation goes through the ALU, the arithmetic logic unit."
   ],
   [
    6.912,
    "It takes two sources and an operation, and writes a result."
   ],
   [
    10.831,
    "But it also writes a set of flags, in the flags register."
   ],
   [
    14.568,
    "Each flag is a single bit."
   ],
   [
    16.56,
    "A flag is set when it equals one, and clear, or reset, when it equals zero."
   ],
   [
    22.107,
    "Conditional instructions test these bits to decide where the program goes next."
   ]
  ]
 },
 "zfsf": {
  "dur": 21.36,
  "marks": {
   "sub1": 2.133,
   "zf1": 5.584,
   "sf1": 7.862,
   "sub2": 11.365,
   "zf2": 15.35,
   "sf2": 18.448
  },
  "cues": [
   [
    0.1,
    "Let's watch two flags at work."
   ],
   [
    2.133,
    "Subtract five from five."
   ],
   [
    4.073,
    "The result is zero, so the zero flag is set to one."
   ],
   [
    7.862,
    "The result isn't negative, so the sign flag is clear."
   ],
   [
    11.365,
    "Now subtract five from three."
   ],
   [
    13.266,
    "The result is negative two."
   ],
   [
    15.35,
    "It isn't zero, so the zero flag clears."
   ],
   [
    18.448,
    "It is negative, so the sign flag is set."
   ]
  ]
 },
 "others": {
  "dur": 24.504,
  "marks": {
   "cf": 1.613,
   "of": 4.764,
   "if": 8.67,
   "pf": 16.547,
   "even": 19.646,
   "odd": 22.941
  },
  "cues": [
   [
    0.1,
    "Four more flags to know."
   ],
   [
    1.613,
    "The carry flag records a carry out of the top bit."
   ],
   [
    4.764,
    "The overflow flag reports a signed result too big to fit."
   ],
   [
    8.67,
    "The interrupt flag decides whether outside interrupts, like a key press, are processed."
   ],
   [
    14.008,
    "One enables them, zero ignores them."
   ],
   [
    16.547,
    "And the parity flag looks at the one bits in the result."
   ],
   [
    19.646,
    "On x86, an even count sets it to one, and an odd count clears it."
   ]
  ]
 },
 "q2": {
  "dur": 2.784,
  "marks": {},
  "cues": [
   [
    0.1,
    "Quick check."
   ],
   [
    1.183,
    "Predict the flags."
   ]
  ]
 },
 "segments": {
  "dur": 21.456,
  "marks": {
   "code": 5.193,
   "dseg": 8.37,
   "stack": 12.277,
   "regs": 16.573
  },
  "cues": [
   [
    0.1,
    "Last group: the segment registers."
   ],
   [
    2.654,
    "A program is divided into segments."
   ],
   [
    5.193,
    "The code segment holds the instructions to execute."
   ],
   [
    8.37,
    "The data segment holds data, constants and work areas."
   ],
   [
    12.277,
    "The stack segment holds data and the return addresses of subroutines."
   ],
   [
    16.573,
    "CS, DS and SS each store the starting address of their segment."
   ]
  ]
 },
 "address": {
  "dur": 18.648,
  "marks": {
   "offset": 5.154,
   "combine": 7.576,
   "csip": 11.079
  },
  "cues": [
   [
    0.1,
    "A starting address alone isn't enough."
   ],
   [
    2.355,
    "To reach one spot inside a segment, you also need an offset: how far in it sits."
   ],
   [
    7.576,
    "The processor combines the segment's start with the offset."
   ],
   [
    11.079,
    "That's why the current instruction is written CS:IP: the code segment, plus the instruction pointer's offset."
   ]
  ]
 },
 "q3": {
  "dur": 2.976,
  "marks": {},
  "cues": [
   [
    0.1,
    "Quick check."
   ],
   [
    1.183,
    "Find the current instruction."
   ]
  ]
 },
 "wrap": {
  "dur": 19.824,
  "marks": {
   "w1": 1.118,
   "w2": 4.542,
   "w3": 9.047,
   "w4": 13.279,
   "end": 17.797
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "Registers are fast storage inside the processor."
   ],
   [
    4.542,
    "EAX holds AX, and AX holds AH and AL."
   ],
   [
    9.047,
    "Flags are single bits the ALU sets or clears after an operation."
   ],
   [
    13.279,
    "A segment register gives a start, and an offset finds the spot inside."
   ],
   [
    17.797,
    "Now try the chapter practice."
   ]
  ]
 },
 "final1": {
  "dur": 3.024,
  "marks": {},
  "cues": [
   [
    0.1,
    "Chapter practice."
   ],
   [
    1.626,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 3.528,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "That's the end of registers and flags."
   ]
  ]
 }
};
