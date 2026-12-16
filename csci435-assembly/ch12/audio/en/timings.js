window.TIMINGS = {
 "intro": {
  "dur": 4.608,
  "marks": {
   "expr": 2.587
  },
  "cues": [
   [
    0.1,
    "Lesson two of week eleven: division, and turning formulas into code."
   ]
  ]
 },
 "div": {
  "dur": 28.344,
  "marks": {
   "div": 2.237,
   "idiv": 4.282,
   "two": 9.412,
   "keep": 15.258,
   "danger": 18.383,
   "stop": 23.592
  },
  "cues": [
   [
    0.1,
    "Division has two instructions."
   ],
   [
    2.237,
    "DIV divides unsigned numbers, and IDIV divides signed ones."
   ],
   [
    6.704,
    "Each takes one operand: the divisor."
   ],
   [
    9.412,
    "Division gives two results."
   ],
   [
    11.417,
    "Seventeen divided by five is three, remainder two."
   ],
   [
    15.258,
    "The processor keeps both, in two registers."
   ],
   [
    18.383,
    "And there is a danger."
   ],
   [
    19.79,
    "Multiplication can never overflow, but division can."
   ],
   [
    23.592,
    "If the quotient does not fit, the program stops with a divide overflow error."
   ]
  ]
 },
 "divwhere": {
  "dur": 33.096,
  "marks": {
   "b8": 1.573,
   "b16": 8.631,
   "b32": 15.415,
   "pattern": 20.948,
   "set": 25.779
  },
  "cues": [
   [
    0.1,
    "Here is where things go."
   ],
   [
    1.573,
    "With an eight bit divisor, the dividend is AX."
   ],
   [
    5.011,
    "The quotient goes to AL, and the remainder to AH."
   ],
   [
    8.631,
    "Sixteen bits: the dividend is DX:AX."
   ],
   [
    12.329,
    "Quotient in AX, remainder in DX."
   ],
   [
    15.415,
    "Thirty-two bits: EDX:EAX, giving EAX and EDX."
   ],
   [
    20.948,
    "The pattern: the quotient goes to the low register, the remainder to the high one."
   ],
   [
    25.779,
    "So before a sixteen or thirty-two bit divide, always set the high part."
   ],
   [
    30.649,
    "For unsigned numbers, make it zero."
   ]
  ]
 },
 "divex": {
  "dur": 22.752,
  "marks": {
   "l1": 5.193,
   "l2": 7.12,
   "l3": 8.709,
   "l4": 10.649,
   "res": 11.782,
   "bug": 17.003
  },
  "cues": [
   [
    0.1,
    "An example: 8003h divided by 100h."
   ],
   [
    5.193,
    "First, clear DX."
   ],
   [
    7.12,
    "Put the dividend in AX, and the divisor in CX."
   ],
   [
    10.649,
    "Then divide."
   ],
   [
    11.782,
    "AX gets the quotient, 0080h, and DX the remainder, three."
   ],
   [
    17.003,
    "The most common bug is forgetting to clear DX."
   ],
   [
    20.011,
    "Whatever is left there becomes part of the dividend."
   ]
  ]
 },
 "q1": {
  "dur": 2.112,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Divide."
   ]
  ]
 },
 "overflow": {
  "dur": 27.072,
  "marks": {
   "setup": 1.847,
   "res": 8.435,
   "boom": 14.503,
   "check": 17.368
  },
  "cues": [
   [
    0.1,
    "Now, what happens here?"
   ],
   [
    1.847,
    "DX:AX holds 00876002h, and we divide by 10h."
   ],
   [
    8.435,
    "The quotient is 87600h: five hex digits, too big for AX."
   ],
   [
    14.503,
    "Divide overflow!"
   ],
   [
    15.805,
    "The program stops."
   ],
   [
    17.368,
    "A quick check before dividing: overflow happens when the high part is greater than or equal to the divisor."
   ],
   [
    23.553,
    "Here, 87h is at least 10h."
   ]
  ]
 },
 "signext": {
  "dur": 37.632,
  "marks": {
   "al": 2.954,
   "wrong": 6.495,
   "right": 11.404,
   "cpu": 18.305,
   "cbw": 20.193,
   "cwd": 23.331,
   "cdq": 27.485,
   "unsigned": 32.055
  },
  "cues": [
   [
    0.1,
    "For signed division, the high half needs care."
   ],
   [
    2.954,
    "Take minus forty-eight in AL: D zero hex."
   ],
   [
    6.495,
    "If AH is zero, AX reads as plus two hundred eight."
   ],
   [
    10.545,
    "Wrong."
   ],
   [
    11.404,
    "Instead, fill AH with copies of the sign bit: all ones."
   ],
   [
    15.883,
    "Now AX is minus forty-eight."
   ],
   [
    18.305,
    "The processor does this for you."
   ],
   [
    20.193,
    "CBW extends AL into AX."
   ],
   [
    23.331,
    "CWD extends AX into DX:AX."
   ],
   [
    27.485,
    "And CDQ extends EAX into EDX:EAX."
   ],
   [
    32.055,
    "For unsigned division, put zero in the high part instead."
   ],
   [
    35.623,
    "None of these change the flags."
   ]
  ]
 },
 "idivex": {
  "dur": 14.784,
  "marks": {
   "s1": 2.524,
   "s2": 3.865,
   "s3": 4.894,
   "s4": 6.313,
   "res": 7.29,
   "sign": 12.225
  },
  "cues": [
   [
    0.1,
    "So signed division takes four steps."
   ],
   [
    2.524,
    "Load the dividend."
   ],
   [
    3.865,
    "Extend it."
   ],
   [
    4.894,
    "Load the divisor."
   ],
   [
    6.313,
    "Divide."
   ],
   [
    7.29,
    "Minus forty-eight divided by five gives minus nine, remainder minus three."
   ],
   [
    12.225,
    "The remainder takes the sign of the dividend."
   ]
  ]
 },
 "q2": {
  "dur": 2.352,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Signed division."
   ]
  ]
 },
 "expr": {
  "dur": 30.504,
  "marks": {
   "r1": 1.508,
   "r2": 4.152,
   "r3": 11.001,
   "r4": 14.191,
   "ex": 16.808,
   "l1": 20.935,
   "l2": 22.146,
   "l3": 24.816,
   "l4": 26.795,
   "l5": 28.422
  },
  "cues": [
   [
    0.1,
    "Now, formulas."
   ],
   [
    1.508,
    "Four rules."
   ],
   [
    2.628,
    "Work in registers."
   ],
   [
    4.152,
    "Follow the order of operations: brackets first, then multiply and divide, then add and subtract."
   ],
   [
    11.001,
    "After a multiply, check for overflow with JO."
   ],
   [
    14.191,
    "And store the result in the variable last."
   ],
   [
    16.808,
    "Take var four equals var one plus var two, times var three."
   ],
   [
    20.935,
    "Load var one, and add var two: the brackets first."
   ],
   [
    24.816,
    "Then multiply by var three."
   ],
   [
    26.795,
    "Jump if it overflowed."
   ],
   [
    28.422,
    "Finally, store the result."
   ]
  ]
 },
 "harder": {
  "dur": 31.296,
  "marks": {
   "right": 7.159,
   "r1": 8.891,
   "r2": 10.988,
   "r3": 14.659,
   "left": 20.649,
   "l1": 22.055,
   "l2": 28.24,
   "l3": 29.79
  },
  "cues": [
   [
    0.1,
    "A harder one: var four equals var one times minus five, divided by minus var two, mod var three."
   ],
   [
    7.159,
    "Start with the right side."
   ],
   [
    8.891,
    "Load var two and negate it."
   ],
   [
    10.988,
    "Sign extend with CDQ, and divide by var three."
   ],
   [
    14.659,
    "The percent sign means remainder, so the answer is in EDX."
   ],
   [
    19.047,
    "Save it in EBX."
   ],
   [
    20.649,
    "Now the left side."
   ],
   [
    22.055,
    "Load minus five, and multiply by var one: the product is in EDX:EAX."
   ],
   [
    28.24,
    "Divide by EBX, and store the quotient."
   ]
  ]
 },
 "q3": {
  "dur": 2.568,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Pick the right code."
   ]
  ]
 },
 "stack": {
  "dur": 29.928,
  "marks": {
   "push": 11.873,
   "work": 15.857,
   "pop1": 16.899,
   "pop2": 20.805,
   "rule": 23.995
  },
  "cues": [
   [
    0.1,
    "Sometimes registers must keep their values."
   ],
   [
    3.006,
    "Say EAX equals ECX times EDX, divided by EAX, and ECX and EDX must not change."
   ],
   [
    11.873,
    "Push ECX, EDX and EAX onto the stack."
   ],
   [
    15.857,
    "Multiply, then pop the saved EAX into ECX, and divide."
   ],
   [
    20.805,
    "Finally pop EDX and ECX back."
   ],
   [
    23.995,
    "The rule: the last value pushed is the first popped, so pop in the reverse order of push."
   ]
  ]
 },
 "wrap": {
  "dur": 24.096,
  "marks": {
   "w1": 1.118,
   "w2": 6.521,
   "w3": 14.568,
   "w4": 17.784,
   "end": 22.068
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "DIV and IDIV put the quotient in the low register and the remainder in the high one."
   ],
   [
    6.521,
    "Set the high part first: zero for unsigned, or CBW, CWD or CDQ for signed."
   ],
   [
    14.568,
    "If the quotient does not fit, the program stops."
   ],
   [
    17.784,
    "For formulas, follow the order of operations, and store last."
   ],
   [
    22.068,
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
  "dur": 3.84,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "Next: arithmetic and the flags."
   ]
  ]
 }
};
