export const QUESTS = [
  {
    id: 1,
    levelId: 1,
    title: "HELLO JAVA VILLAGE",
    category: "Variables",
    difficulty: "EASY",
    xp: 100,
    coins: 25,
    description: "Welcome to Variable Village! Your first task is to print the classic hero greeting 'Hello, CodeQuest!' to the console.",
    lesson: "In Java, System.out.println() prints text to the screen followed by a new line. Every statement ends with a semicolon (;).",
    hint: "Make sure you call System.out.println(\"Hello, CodeQuest!\"); inside the main method.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Print "Hello, CodeQuest!"
        
    }
}`,
    expectedOutput: "Hello, CodeQuest!",
    testCases: [
      { id: 1, description: "Output matches 'Hello, CodeQuest!'", expected: "Hello, CodeQuest!" },
      { id: 2, description: "Uses System.out.println", pattern: /System\.out\.println\s*\(/ }
    ]
  },
  {
    id: 2,
    levelId: 1,
    title: "STORING MANA",
    category: "Variables",
    difficulty: "EASY",
    xp: 100,
    coins: 25,
    description: "Create an integer variable named 'mana' with a value of 100, and print its value.",
    lesson: "In Java, integer variables are declared with 'int name = value;'.",
    hint: "Declare 'int mana = 100;' and then pass 'mana' to System.out.println(mana);",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Declare int mana = 100
        // Print mana
        
    }
}`,
    expectedOutput: "100",
    testCases: [
      { id: 1, description: "Output is 100", expected: "100" },
      { id: 2, description: "Variable 'mana' declared as int", pattern: /int\s+mana\s*=\s*100/ }
    ]
  },
  {
    id: 3,
    levelId: 1,
    title: "HERO CREED",
    category: "Variables",
    difficulty: "EASY",
    xp: 120,
    coins: 30,
    description: "Create a String variable 'hero' set to 'Warrior' and an int variable 'level' set to 7. Print them concatenated as 'Warrior - Level 7'.",
    lesson: "Strings store text. You can combine (concatenate) Strings and numbers using the '+' operator.",
    hint: "System.out.println(hero + \" - Level \" + level);",
    starterCode: `public class Main {
    public static void main(String[] args) {
        String hero = "Warrior";
        int level = 7;
        
        // Print "Warrior - Level 7"
        
    }
}`,
    expectedOutput: "Warrior - Level 7",
    testCases: [
      { id: 1, description: "Output matches 'Warrior - Level 7'", expected: "Warrior - Level 7" },
      { id: 2, description: "Uses String concatenation with +", pattern: /\+/ }
    ]
  },
  {
    id: 4,
    levelId: 2,
    title: "ARITHMETIC ALCHEMY",
    category: "Operators",
    difficulty: "EASY",
    xp: 120,
    coins: 30,
    description: "Given base damage 45 and bonus damage 15, calculate the total damage and print the result.",
    lesson: "Basic arithmetic in Java uses +, -, *, /, and % (modulo).",
    hint: "int total = baseDamage + bonusDamage; System.out.println(total);",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int baseDamage = 45;
        int bonusDamage = 15;
        
        // Calculate and print total damage
        
    }
}`,
    expectedOutput: "60",
    testCases: [
      { id: 1, description: "Output is 60", expected: "60" },
      { id: 2, description: "Performs addition operation", pattern: /\+/ }
    ]
  },
  {
    id: 5,
    levelId: 2,
    title: "SCANNER CAVERNS",
    category: "Input",
    difficulty: "EASY",
    xp: 140,
    coins: 35,
    description: "Simulate reading a player's score. Calculate final score by multiplying current score (50) by multiplier 3 and print it.",
    lesson: "Java Scanner is used for user input. Multiplication operator in Java is '*'.",
    hint: "Multiply 50 * 3 and print 150.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int score = 50;
        int multiplier = 3;
        
        // Calculate final score = score * multiplier and print
        
    }
}`,
    expectedOutput: "150",
    testCases: [
      { id: 1, description: "Output is 150", expected: "150" },
      { id: 2, description: "Uses multiplication operator *", pattern: /\*/ }
    ]
  },
  {
    id: 6,
    levelId: 3,
    title: "THE GATEKEEPER",
    category: "Conditions",
    difficulty: "MEDIUM",
    xp: 150,
    coins: 40,
    description: "Check if hero's health is greater than 0. If health > 0, print 'ALIVE', otherwise print 'DEFEATED'.",
    lesson: "If-else statements execute code based on boolean conditions (health > 0).",
    hint: "if (health > 0) { System.out.println(\"ALIVE\"); } else { System.out.println(\"DEFEATED\"); }",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int health = 85;
        
        // Write if-else condition for health > 0
        
    }
}`,
    expectedOutput: "ALIVE",
    testCases: [
      { id: 1, description: "Output is ALIVE", expected: "ALIVE" },
      { id: 2, description: "Contains if-else condition", pattern: /if\s*\(.*>\s*0\)/ }
    ]
  },
  {
    id: 7,
    levelId: 3,
    title: "EVEN OR ODD ORB",
    category: "Conditions",
    difficulty: "MEDIUM",
    xp: 150,
    coins: 40,
    description: "Given integer 'number = 14', use the modulo operator (%) to check if it's even. Print 'EVEN' if even, else 'ODD'.",
    lesson: "A number is even if (number % 2 == 0).",
    hint: "Use (number % 2 == 0) inside your if statement.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int number = 14;
        
        // Check if number % 2 == 0
        
    }
}`,
    expectedOutput: "EVEN",
    testCases: [
      { id: 1, description: "Output is EVEN", expected: "EVEN" },
      { id: 2, description: "Uses % operator", pattern: /%/ }
    ]
  },
  {
    id: 8,
    levelId: 4,
    title: "LOOP GUARDIAN",
    category: "Loops",
    difficulty: "MEDIUM",
    xp: 150,
    coins: 50,
    description: "Defeat the Loop Guardian by writing a for loop that prints numbers from 1 to 5, each on a new line.",
    lesson: "For loops repeat code. Syntax: for(int i = 1; i <= 5; i++) { System.out.println(i); }",
    hint: "Use a for loop starting at i = 1 up to i <= 5.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Write a for loop from 1 to 5
        
    }
}`,
    expectedOutput: "1\n2\n3\n4\n5",
    testCases: [
      { id: 1, description: "Outputs numbers 1 through 5", expected: "1\n2\n3\n4\n5" },
      { id: 2, description: "Uses a for loop", pattern: /for\s*\(\s*int\s+i/ }
    ]
  },
  {
    id: 9,
    levelId: 4,
    title: "WHILE DUNGEON",
    category: "Loops",
    difficulty: "MEDIUM",
    xp: 160,
    coins: 50,
    description: "Create a while loop that starts countdown at 3 and counts down to 1, printing each number, then prints 'LAUNCH!'.",
    lesson: "While loops execute as long as a condition remains true. Remember to decrement your loop variable!",
    hint: "int count = 3; while(count > 0) { System.out.println(count); count--; } System.out.println(\"LAUNCH!\");",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int count = 3;
        
        // Write while loop
        
    }
}`,
    expectedOutput: "3\n2\n1\nLAUNCH!",
    testCases: [
      { id: 1, description: "Output counts down 3, 2, 1 then LAUNCH!", expected: "3\n2\n1\nLAUNCH!" },
      { id: 2, description: "Uses while loop", pattern: /while\s*\(/ }
    ]
  },
  {
    id: 10,
    levelId: 4,
    title: "SUMMATION SHRINE",
    category: "Loops",
    difficulty: "MEDIUM",
    xp: 170,
    coins: 50,
    description: "Calculate the sum of all numbers from 1 to 10 using a loop and print the total sum (which should be 55).",
    lesson: "Accumulator variables (like int sum = 0;) store running totals inside loops.",
    hint: "int sum = 0; for(int i=1; i<=10; i++) { sum += i; } System.out.println(sum);",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        
        // Loop from 1 to 10 and add to sum
        
        // Print sum
    }
}`,
    expectedOutput: "55",
    testCases: [
      { id: 1, description: "Output is 55", expected: "55" },
      { id: 2, description: "Accumulates sum inside loop", pattern: /sum\s*\+=/ }
    ]
  },
  {
    id: 11,
    levelId: 5,
    title: "FUNCTION FORGE",
    category: "Methods",
    difficulty: "MEDIUM",
    xp: 180,
    coins: 60,
    description: "Write a static method named 'square' that takes an int x and returns x * x. Call square(6) and print the result.",
    lesson: "Methods encapsulate reusable code. Syntax: public static int square(int x) { return x * x; }",
    hint: "Define 'public static int square(int x) { return x * x; }' outside main, and call it inside main.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int result = square(6);
        System.out.println(result);
    }
    
    // Define public static int square(int x) method here
    
}`,
    expectedOutput: "36",
    testCases: [
      { id: 1, description: "Output is 36", expected: "36" },
      { id: 2, description: "Defines static method square", pattern: /public\s+static\s+int\s+square\s*\(/ }
    ]
  },
  {
    id: 12,
    levelId: 6,
    title: "ARRAY VAULT",
    category: "Arrays",
    difficulty: "HARD",
    xp: 200,
    coins: 75,
    description: "Given an array of scores {80, 95, 90}, print the maximum score in the array using a loop.",
    lesson: "Arrays store fixed collections of elements. Iterate using array.length.",
    hint: "int max = scores[0]; for(int s : scores) { if(s > max) max = s; } System.out.println(max);",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int[] scores = {80, 95, 90};
        
        // Find and print maximum value (95)
        
    }
}`,
    expectedOutput: "95",
    testCases: [
      { id: 1, description: "Output is 95", expected: "95" },
      { id: 2, description: "Iterates through array", pattern: /for\s*\(/ }
    ]
  },
  {
    id: 13,
    levelId: 6,
    title: "STRING MATRIX",
    category: "Strings",
    difficulty: "HARD",
    xp: 220,
    coins: 80,
    description: "Given String text = 'codequest', print its length, uppercase version, and reversed string on separate lines.",
    lesson: "String methods include .length(), .toUpperCase(), and StringBuilder reversal.",
    hint: "System.out.println(text.length()); System.out.println(text.toUpperCase()); and print reversed.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        String text = "codequest";
        
        // Print text.length()
        // Print text.toUpperCase()
        // Print reversed string "tseuqedoc"
        
    }
}`,
    expectedOutput: "9\nCODEQUEST\ntseuqedoc",
    testCases: [
      { id: 1, description: "Output has length 9, CODEQUEST, and tseuqedoc", expected: "9\nCODEQUEST\ntseuqedoc" },
      { id: 2, description: "Uses toUpperCase()", pattern: /\.toUpperCase\(\)/ }
    ]
  },
  {
    id: 14,
    levelId: 7,
    title: "HERO CLASS CASTLE",
    category: "OOP",
    difficulty: "HARD",
    xp: 250,
    coins: 100,
    description: "Create a Hero class with name and level properties, and an attack() method that prints '[Name] attacks with level [Level] power!'. Instanciate Hero('Arthur', 10) and call attack().",
    lesson: "Classes define objects in Java Object-Oriented Programming (OOP).",
    hint: "Create a Hero object and invoke attack() method.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        Hero hero = new Hero("Arthur", 10);
        hero.attack();
    }
}

class Hero {
    String name;
    int level;
    
    public Hero(String name, int level) {
        this.name = name;
        this.level = level;
    }
    
    public void attack() {
        // Print: Arthur attacks with level 10 power!
    }
}`,
    expectedOutput: "Arthur attacks with level 10 power!",
    testCases: [
      { id: 1, description: "Output matches attack message", expected: "Arthur attacks with level 10 power!" },
      { id: 2, description: "Defines attack method in Hero class", pattern: /void\s+attack\s*\(\)/ }
    ]
  },
  {
    id: 15,
    levelId: 7,
    title: "PALINDROME GUARDIAN",
    category: "Strings",
    difficulty: "HARD",
    xp: 300,
    coins: 120,
    description: "Check if the string 'radar' is a palindrome (reads the same backward as forward). Print 'PALINDROME' if true.",
    lesson: "A palindrome is a string equal to its reverse.",
    hint: "Compare string to reversed string.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        String word = "radar";
        
        // Check if palindrome and print "PALINDROME"
        
    }
}`,
    expectedOutput: "PALINDROME",
    testCases: [
      { id: 1, description: "Output is PALINDROME", expected: "PALINDROME" },
      { id: 2, description: "Checks palindrome logic", pattern: /PALINDROME/ }
    ]
  },
  {
    id: 16,
    levelId: 8,
    title: "👹 JAVA OVERLORD",
    category: "Boss Battle",
    difficulty: "BOSS",
    xp: 1000,
    coins: 500,
    isBoss: true,
    description: "⚠ WARNING: BOSS BATTLE! The Java Overlord demands a legendary algorithm! Write a Java program that prints prime numbers from 2 to 20, separated by spaces on a single line.",
    lesson: "A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself.",
    hint: "Primes between 2 and 20 are: 2 3 5 7 11 13 17 19. Loop through 2 to 20, check primality for each, and print separated by spaces.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // DEFEAT THE JAVA OVERLORD!
        // Print prime numbers from 2 to 20 separated by spaces: "2 3 5 7 11 13 17 19"
        
    }
}`,
    expectedOutput: "2 3 5 7 11 13 17 19",
    testCases: [
      { id: 1, description: "Output lists all primes 2 3 5 7 11 13 17 19", expected: "2 3 5 7 11 13 17 19" },
      { id: 2, description: "Uses loop to check numbers", pattern: /for|while/ }
    ]
  }
];
