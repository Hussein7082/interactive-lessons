window.TIMINGS = {
 "intro": {
  "dur": 10.224,
  "marks": {
   "plan": 2.797,
   "next": 6.704
  },
  "cues": [
   [
    0.1,
    "Week eleven: arithmetic instructions."
   ],
   [
    2.797,
    "This first lesson covers adding, subtracting and multiplying."
   ],
   [
    6.704,
    "Dividing, and the flags, come in the next two lessons."
   ]
  ]
 },
 "incdec": {
  "dur": 24.672,
  "marks": {
   "inc": 2.209,
   "dec": 2.613,
   "ops": 8.709,
   "run": 13.357,
   "flags": 17.003,
   "cf": 22.524
  },
  "cues": [
   [
    0.1,
    "The simplest arithmetic instructions are INC and DEC."
   ],
   [
    3.396,
    "Each takes one operand, the destination."
   ],
   [
    6.053,
    "INC adds one to it, and DEC subtracts one."
   ],
   [
    8.709,
    "The operand can be a register of any size, or a variable in memory."
   ],
   [
    13.357,
    "Watch DL: increment, increment, decrement."
   ],
   [
    17.003,
    "One detail to remember."
   ],
   [
    18.826,
    "INC and DEC change the zero, sign and overflow flags, but they never change the carry flag."
   ]
  ]
 },
 "size": {
  "dur": 23.76,
  "marks": {
   "start": 2.29,
   "incax": 4.985,
   "axr": 10.61,
   "again": 13.396,
   "incal": 16.261,
   "lost": 20.402
  },
  "cues": [
   [
    0.1,
    "The size of the operand matters."
   ],
   [
    2.29,
    "Put 00FFh in AX."
   ],
   [
    4.985,
    "Increment all of AX, sixteen bits, and F F plus one carries into AH."
   ],
   [
    10.61,
    "AX becomes 0100h."
   ],
   [
    13.396,
    "Now start again, and increment only AL."
   ],
   [
    16.261,
    "AL has eight bits, so F F plus one wraps around to zero."
   ],
   [
    20.402,
    "The carry is lost, and AH stays zero."
   ]
  ]
 },
 "q1": {
  "dur": 2.712,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Trace the registers."
   ]
  ]
 },
 "addsub": {
  "dur": 41.52,
  "marks": {
   "add": 0.946,
   "sub": 1.181,
   "trace": 7.68,
   "a1": 11.99,
   "s1": 17.342,
   "rules": 22.342,
   "memmem": 27.641,
   "flags": 34.034
  },
  "cues": [
   [
    0.1,
    "Next, ADD and SUB."
   ],
   [
    1.951,
    "They take two operands, a destination and a source, and the result goes into the destination."
   ],
   [
    7.68,
    "Trace EAX."
   ],
   [
    9.139,
    "Move 10000h into it."
   ],
   [
    11.99,
    "Add 40000h: now it holds 50000h."
   ],
   [
    17.342,
    "Subtract 20000h: 30000h."
   ],
   [
    22.342,
    "Almost any pair of operands is allowed: registers, memory and constants."
   ],
   [
    27.641,
    "The one exception is memory to memory."
   ],
   [
    30.31,
    "To add two variables, load one into a register first."
   ],
   [
    34.034,
    "ADD and SUB set or clear the carry, overflow, zero, sign and parity flags, based on the result."
   ]
  ]
 },
 "q2": {
  "dur": 4.464,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Trace BL, then decide which lines are allowed."
   ]
  ]
 },
 "mul": {
  "dur": 26.28,
  "marks": {
   "mul": 1.626,
   "imul": 3.618,
   "r1": 7.355,
   "r2": 12.628,
   "r3": 17.407,
   "r4": 21.469
  },
  "cues": [
   [
    0.1,
    "Now multiplication."
   ],
   [
    1.626,
    "MUL multiplies unsigned numbers, and IMUL multiplies signed ones."
   ],
   [
    5.831,
    "In their one-operand form, you give only the multiplier: a register or a memory operand, never a constant."
   ],
   [
    12.628,
    "The multiplicand must already be in AL, AX or EAX."
   ],
   [
    17.407,
    "The product is twice as wide, so it fills two registers."
   ],
   [
    21.469,
    "And both set the carry and overflow flags when the upper half of the product is used."
   ]
  ]
 },
 "mulwhere": {
  "dur": 35.976,
  "marks": {
   "b8": 3.917,
   "b16": 9.568,
   "b32": 14.685,
   "why": 19.282,
   "pair": 29.477
  },
  "cues": [
   [
    0.1,
    "Where does everything go?"
   ],
   [
    1.482,
    "It depends on the size of the multiplier."
   ],
   [
    3.917,
    "With an eight bit multiplier, AL is multiplied, and the product lands in AX."
   ],
   [
    9.568,
    "Sixteen bits: AX times the operand, into DX:AX."
   ],
   [
    14.685,
    "Thirty-two bits: EAX, into EDX:EAX."
   ],
   [
    19.282,
    "Why two registers?"
   ],
   [
    20.714,
    "Two hundred fifty-five times two hundred fifty-five is sixty-five thousand and twenty-five."
   ],
   [
    26.443,
    "Two eight bit numbers can give a sixteen bit answer."
   ],
   [
    29.477,
    "DX:AX means DX holds the high half and AX the low half, like one long number."
   ]
  ]
 },
 "mulex": {
  "dur": 32.904,
  "marks": {
   "e1": 1.404,
   "e1r": 6.339,
   "cf1": 14.373,
   "e2": 18.097,
   "e2r": 23.774,
   "cf2": 29.347
  },
  "cues": [
   [
    0.1,
    "Two examples."
   ],
   [
    1.404,
    "2000h times 100h, with sixteen bits."
   ],
   [
    6.339,
    "The product is 200000h."
   ],
   [
    10.245,
    "DX gets 0020h, and AX gets zero."
   ],
   [
    14.373,
    "The answer spills into DX, so the carry flag is set."
   ],
   [
    18.097,
    "Now 12345h times 1000h, with thirty-two bits."
   ],
   [
    23.774,
    "The product, 12345000h, fits in EAX."
   ],
   [
    29.347,
    "EDX is empty, so the carry flag is clear."
   ]
  ]
 },
 "q3": {
  "dur": 2.208,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Multiply."
   ]
  ]
 },
 "imul": {
  "dur": 26.352,
  "marks": {
   "rule": 2.498,
   "pos": 6.339,
   "posah": 9.36,
   "neg": 11.456,
   "negah": 14.868,
   "of": 17.42
  },
  "cues": [
   [
    0.1,
    "Signed multiplication keeps the sign."
   ],
   [
    2.498,
    "The upper half of the product is a copy of the lower half's sign bit."
   ],
   [
    6.339,
    "For plus seventy-nine, the sign bit is zero, so AH is all zeros."
   ],
   [
    11.456,
    "For minus one hundred thirteen, the sign bit is one, so AH is all ones: F F."
   ],
   [
    17.42,
    "When the upper half is not just a copy of that sign bit, the answer did not fit in the lower half."
   ],
   [
    22.98,
    "Then the overflow and carry flags are both set."
   ]
  ]
 },
 "imulex": {
  "dur": 20.784,
  "marks": {
   "e1": 1.691,
   "ax": 4.62,
   "look": 7.446,
   "ah": 11.808,
   "of": 15.245
  },
  "cues": [
   [
    0.1,
    "Here is that rule at work."
   ],
   [
    1.691,
    "Forty-eight times four is one hundred ninety-two, so AX is 00C0h."
   ],
   [
    7.446,
    "As a signed byte, C zero is negative, because its top bit is one."
   ],
   [
    11.808,
    "But AH is zero zero, not a copy of that one."
   ],
   [
    15.245,
    "So the overflow flag is set: plus one hundred ninety-two does not fit in a signed byte."
   ]
  ]
 },
 "q4": {
  "dur": 2.904,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Find the overflow flag."
   ]
  ]
 },
 "wrap": {
  "dur": 21.552,
  "marks": {
   "w1": 1.118,
   "w2": 5.167,
   "w3": 8.67,
   "w4": 14.751,
   "end": 19.516
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "INC and DEC add or subtract one, and leave the carry flag alone."
   ],
   [
    5.167,
    "ADD and SUB take any operands except memory to memory."
   ],
   [
    8.67,
    "MUL and IMUL use AL, AX or EAX, and the product fills two registers."
   ],
   [
    14.751,
    "For IMUL, overflow means the upper half is more than a copy of the sign bit."
   ],
   [
    19.516,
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
  "dur": 3.744,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "Next: division and expressions."
   ]
  ]
 }
};
