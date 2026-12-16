window.TIMINGS = {
 "intro": {
  "dur": 4.104,
  "marks": {
   "sub": 2.053
  },
  "cues": [
   [
    0.1,
    "The last lesson of week eleven: how arithmetic sets the flags."
   ]
  ]
 },
 "table": {
  "dur": 24.624,
  "marks": {
   "zf": 5.766,
   "sf": 9.178,
   "cf": 13.11,
   "of": 17.615,
   "mov": 21.339
  },
  "cues": [
   [
    0.1,
    "Four flags matter most for arithmetic."
   ],
   [
    2.615,
    "Each describes the destination after the operation."
   ],
   [
    5.766,
    "The zero flag is set when the result equals zero."
   ],
   [
    9.178,
    "The sign flag is set when it is negative: its top bit is one."
   ],
   [
    13.11,
    "The carry flag is set when the result is out of range as an unsigned number."
   ],
   [
    17.615,
    "And the overflow flag, when it is out of range as a signed number."
   ],
   [
    21.339,
    "One reminder: MOV never changes the flags."
   ]
  ]
 },
 "zfsf": {
  "dur": 33.744,
  "marks": {
   "z1": 1.964,
   "z2": 8.006,
   "z3": 15.271,
   "s1": 19.243,
   "s2": 26.639,
   "copy": 30.506
  },
  "cues": [
   [
    0.1,
    "Let's watch the zero flag."
   ],
   [
    1.964,
    "Move one into CX, and subtract one."
   ],
   [
    4.62,
    "CX is zero, so the zero flag is set."
   ],
   [
    8.006,
    "Put FFFFh in AX, and increment it."
   ],
   [
    11.079,
    "Sixteen bits wrap around to zero: the zero flag is set again."
   ],
   [
    15.271,
    "Increment once more, to one, and the zero flag clears."
   ],
   [
    19.243,
    "Now the sign flag."
   ],
   [
    20.714,
    "Put zero in AL and subtract one: all ones, minus one."
   ],
   [
    24.842,
    "The sign flag is set."
   ],
   [
    26.639,
    "Add two, and AL is one."
   ],
   [
    28.787,
    "The sign flag clears."
   ],
   [
    30.506,
    "The sign flag is simply a copy of the highest bit."
   ]
  ]
 },
 "carry": {
  "dur": 31.128,
  "marks": {
   "add": 2.641,
   "sub": 5.597,
   "inc": 10.792,
   "neg": 12.589,
   "ex1": 15.792,
   "ex1r": 19.373,
   "ex2": 24.594,
   "ex2r": 28.201
  },
  "cues": [
   [
    0.1,
    "The carry flag depends on the instruction."
   ],
   [
    2.641,
    "After ADD, it is the carry out of the top bit."
   ],
   [
    5.597,
    "After SUB, it is set when we had to borrow: the unsigned result went below zero."
   ],
   [
    10.792,
    "INC and DEC never change it."
   ],
   [
    12.589,
    "And NEG sets it whenever the operand is not zero."
   ],
   [
    15.792,
    "For example, F F hex plus one, in eight bits."
   ],
   [
    19.373,
    "The answer is zero, and a one carries out of the top bit: the carry flag is set."
   ],
   [
    24.594,
    "Two minus three, in eight bits, gives F F hex."
   ],
   [
    28.201,
    "We had to borrow, so the carry flag is set."
   ]
  ]
 },
 "q1": {
  "dur": 2.664,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Fill in the flags."
   ]
  ]
 },
 "overflow": {
  "dur": 35.424,
  "marks": {
   "ex": 1.795,
   "res": 6.899,
   "why": 9.113,
   "read": 16.665,
   "of": 21.665,
   "rule": 23.683,
   "rule2": 29.803,
   "rule3": 31.886
  },
  "cues": [
   [
    0.1,
    "Now the overflow flag."
   ],
   [
    1.795,
    "Move plus one hundred twenty-seven into AL: seven F hex."
   ],
   [
    6.04,
    "Add one."
   ],
   [
    6.899,
    "AL becomes eight zero hex."
   ],
   [
    9.113,
    "As a signed byte, the answer should be plus one hundred twenty-eight, but a signed byte only goes up to plus one hundred twenty-seven."
   ],
   [
    16.665,
    "Eight zero hex reads as minus one hundred twenty-eight."
   ],
   [
    19.985,
    "The signed answer is wrong, so the overflow flag is set."
   ],
   [
    23.683,
    "For addition, there is a rule of thumb."
   ],
   [
    26.066,
    "Overflow happens only when two positives give a negative, or two negatives give a positive."
   ],
   [
    31.886,
    "Adding a positive and a negative can never overflow."
   ]
  ]
 },
 "q2": {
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
 "hardware": {
  "dur": 40.824,
  "marks": {
   "cant": 1.639,
   "both": 7.589,
   "you": 10.883,
   "u": 13.709,
   "s": 15.857,
   "how": 18.149,
   "ofhow": 23.058,
   "demo": 27.719,
   "sub": 36.599
  },
  "cues": [
   [
    0.1,
    "Here is the hardware view."
   ],
   [
    1.639,
    "The processor cannot tell signed numbers from unsigned ones."
   ],
   [
    5.076,
    "Every instruction works the same on both, and it always sets both the carry and the overflow flag."
   ],
   [
    10.883,
    "You, the programmer, choose which one to check: the carry flag for unsigned numbers, the overflow flag for signed ones."
   ],
   [
    18.149,
    "Inside, for addition, the carry flag is the carry out of the most significant bit."
   ],
   [
    23.058,
    "The overflow flag is that carry out, exclusive-or the carry into that bit."
   ],
   [
    27.719,
    "Seven F plus one: a one carries into the top bit, but nothing carries out."
   ],
   [
    32.706,
    "One, exclusive-or zero, is one: overflow."
   ],
   [
    36.599,
    "Subtraction adds the negated source, and then inverts the carry flag."
   ]
  ]
 },
 "parity": {
  "dur": 24.648,
  "marks": {
   "rule": 2.068,
   "even": 5.935,
   "ex1": 7.784,
   "p1": 14.516,
   "ex2": 16.313,
   "p2": 22.68
  },
  "cues": [
   [
    0.1,
    "Last, the parity flag."
   ],
   [
    2.068,
    "It looks at the lowest byte of the result, and counts its one bits."
   ],
   [
    5.935,
    "An even count sets it to one."
   ],
   [
    7.784,
    "Add two to one zero zero zero one one zero zero: the result has four one bits."
   ],
   [
    13.461,
    "Four is even, so the parity flag is one."
   ],
   [
    16.313,
    "Now subtract one zero zero zero zero zero zero zero."
   ],
   [
    20.376,
    "Three one bits are left: odd, so the parity flag is zero."
   ]
  ]
 },
 "q3": {
  "dur": 2.04,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Parity."
   ]
  ]
 },
 "wrap": {
  "dur": 25.584,
  "marks": {
   "w1": 1.118,
   "w2": 6.261,
   "w3": 10.675,
   "w4": 13.318,
   "end": 23.54
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "The zero flag means the result is zero, and the sign flag copies its top bit."
   ],
   [
    6.261,
    "The carry flag reports unsigned trouble: a carry, or a borrow."
   ],
   [
    10.675,
    "The overflow flag reports signed trouble."
   ],
   [
    13.318,
    "The processor sets both."
   ],
   [
    15.245,
    "For unsigned numbers, use MUL and DIV, and check carry."
   ],
   [
    19.464,
    "For signed, use IMUL and IDIV, and check overflow."
   ],
   [
    23.54,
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
  "dur": 3.624,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "That is the end of arithmetic instructions."
   ]
  ]
 }
};
