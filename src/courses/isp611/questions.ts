import type { Mcq, Tf } from "../types";

export const MCQ: Mcq[] = [
  // ==================================================
  // CHAPTER 1: INTRODUCTION TO OPTIMIZATION
  // 30 MCQ
  // ==================================================

  {
    ch: 1,
    q: "What is the main purpose of optimization?",
    a: "To find the best possible solution",
    d: [
      "To generate solutions without evaluating them",
      "To increase the number of constraints",
      "To select the first available solution",
    ],
    why: "Optimization aims to obtain the best performance by finding suitable variable values (Lecture Note 1, slide 6).",
  },
  {
    ch: 1,
    q: "What does the Latin word optimus mean?",
    a: "The best",
    d: ["The fastest", "The largest", "The simplest"],
    why: "The term optimization originates from optimus, meaning the best (Lecture Note 1, slide 6).",
  },
  {
    ch: 1,
    q: "What does an objective function represent?",
    a: "The quantity to be optimized",
    d: [
      "The number of available algorithms",
      "The list of compulsory restrictions",
      "The representation of every candidate",
    ],
    why: "An objective function represents the quantity that is maximized or minimized (Lecture Note 1, slide 7).",
  },
  {
    ch: 1,
    q: "What is the role of decision variables?",
    a: "To determine the outcome of a solution",
    d: [
      "To replace the objective function",
      "To remove all problem restrictions",
      "To determine the algorithm developer",
    ],
    why: "Decision variables determine the value of the objective function (Lecture Note 1, slide 11).",
  },
  {
    ch: 1,
    q: "What is the purpose of constraints?",
    a: "To define conditions and limitations",
    d: [
      "To guarantee maximum revenue",
      "To eliminate fitness evaluation",
      "To generate random objective functions",
    ],
    why: "Constraints specify conditions that must be considered during optimization (Lecture Note 1, slide 7).",
  },
  {
    ch: 1,
    q: "Which objective is an example of minimization?",
    a: "Reducing total cost",
    d: [
      "Increasing total revenue",
      "Increasing crop yield",
      "Increasing production output",
    ],
    why: "Cost reduction is presented as a minimization objective (Lecture Note 1, slide 11).",
  },
  {
    ch: 1,
    q: "Which objective is an example of maximization?",
    a: "Increasing revenue",
    d: [
      "Reducing travel time",
      "Reducing fuel consumption",
      "Reducing treatment side effects",
    ],
    why: "Revenue maximization is an example of seeking the largest desirable objective value (Lecture Note 1, slide 11).",
  },
  {
    ch: 1,
    q: "What does supply chain optimization aim to improve?",
    a: "Production, distribution and inventory efficiency",
    d: [
      "Hospital treatment planning",
      "Urban traffic signal timing",
      "Lecturer classroom assignment",
    ],
    why: "Supply chain optimization improves production, distribution and inventory to reduce costs and increase efficiency (Lecture Note 1, slide 12).",
  },
  {
    ch: 1,
    q: "What is the purpose of production scheduling?",
    a: "To maximize manufacturing output and minimize costs",
    d: [
      "To determine the shortest route between cities",
      "To optimize hospital bed allocation",
      "To improve crop irrigation",
    ],
    why: "Production scheduling optimizes manufacturing processes for output and cost (Lecture Note 1, slide 12).",
  },
  {
    ch: 1,
    q: "Which application involves optimizing traffic signal timings?",
    a: "Traffic flow optimization",
    d: [
      "Treatment planning",
      "Asset optimization",
      "Production scheduling",
    ],
    why: "Traffic flow optimization manages signals, routes and congestion (Lecture Note 1, slide 13).",
  },
  {
    ch: 1,
    q: "Which activity is an example of transit scheduling?",
    a: "Optimizing bus and train schedules",
    d: [
      "Selecting items for a picnic",
      "Allocating hospital equipment",
      "Planning crop harvesting",
    ],
    why: "Transit scheduling improves the schedules of buses, trains and trams (Lecture Note 1, slide 13).",
  },
  {
    ch: 1,
    q: "What is an objective of crop optimization?",
    a: "Maximizing yield while minimizing resource use",
    d: [
      "Increasing road congestion",
      "Maximizing hospital bed usage",
      "Minimizing manufacturing output",
    ],
    why: "Crop optimization improves planting, harvesting and irrigation to increase yield and reduce resource use (Lecture Note 1, slide 14).",
  },
  {
    ch: 1,
    q: "Which is an example of healthcare resource allocation?",
    a: "Allocating hospital beds and medical staff",
    d: [
      "Selecting products for a lorry",
      "Optimizing railway schedules",
      "Managing crop irrigation",
    ],
    why: "Healthcare resource allocation concerns hospital beds, staff and equipment (Lecture Note 1, slide 15).",
  },
  {
    ch: 1,
    q: "What is the purpose of treatment planning optimization?",
    a: "Improving outcomes and reducing side effects",
    d: [
      "Maximizing transportation distance",
      "Increasing inventory storage",
      "Reducing agricultural yield",
    ],
    why: "Treatment planning optimizes radiation therapy and surgery plans to improve outcomes and reduce side effects (Lecture Note 1, slide 15).",
  },
  {
    ch: 1,
    q: "Which algorithm is associated with birds flying?",
    a: "Particle Swarm Optimization",
    d: [
      "Genetic Algorithm",
      "Ant Colony Optimization",
      "Firefly Algorithm",
    ],
    why: "The introductory slides associate PSO with birds flying (Lecture Note 1, slide 16).",
  },
  {
    ch: 1,
    q: "Which algorithm is associated with ants?",
    a: "Ant Colony Optimization",
    d: [
      "Particle Swarm Optimization",
      "Cuckoo Search",
      "Genetic Algorithm",
    ],
    why: "ACO is identified as an optimization algorithm inspired by ants (Lecture Note 1, slide 16).",
  },
  {
    ch: 1,
    q: "What is the main purpose of a benchmark function?",
    a: "To test optimization algorithm performance",
    d: [
      "To define a lecturer timetable",
      "To remove decision variables",
      "To replace the optimization process",
    ],
    why: "Benchmark functions provide defined mathematical criteria for evaluating algorithms (Lecture Note 2, slide 4).",
  },
  {
    ch: 1,
    q: "How does a benchmark problem differ from a benchmark function?",
    a: "It can represent a broader practical scenario",
    d: [
      "It always has a simpler mathematical structure",
      "It cannot contain constraints",
      "It is limited to continuous functions",
    ],
    why: "Benchmark problems include broader scenarios and practical applications that may contain multiple constraints (Lecture Note 2, slide 4).",
  },
  {
    ch: 1,
    q: "How is the Rastrigin function described?",
    a: "A nonlinear multimodal function",
    d: [
      "A nurse scheduling problem",
      "A vehicle routing problem",
      "A linear resource allocation problem",
    ],
    why: "The Rastrigin function is presented as a nonlinear, non-convex and multimodal benchmark function (Lecture Note 2, slide 5).",
  },
  {
    ch: 1,
    q: "Which is an example of a mathematical benchmark function?",
    a: "Sphere function",
    d: [
      "Travelling Salesman Problem",
      "Knapsack Problem",
      "Nurse scheduling problem",
    ],
    why: "The Sphere function is listed alongside Rastrigin and Ackley as a test function (Lecture Note 2, slide 5).",
  },
  {
    ch: 1,
    q: "What does the Shortest Path Problem minimize?",
    a: "The total weight of edges connecting two vertices",
    d: [
      "The number of available nurses",
      "The total value of selected items",
      "The number of decision variables",
    ],
    why: "SPP finds a path between vertices with minimum total edge weight (Lecture Note 2, slide 8).",
  },
  {
    ch: 1,
    q: "What is a disadvantage of exhaustive search mentioned in the slides?",
    a: "Very high computational time",
    d: [
      "Inability to represent a graph",
      "Absence of possible solutions",
      "Mandatory use of biological operators",
    ],
    why: "Exhaustive search is associated with very high computational time in the shortest path discussion (Lecture Note 2, slides 8–9).",
  },
  {
    ch: 1,
    q: "What distinguishes the Travelling Salesman Problem from a simple shortest path problem?",
    a: "Every city must be visited once before returning to the origin",
    d: [
      "Only two vertices may be visited",
      "Items must be selected under a weight limit",
      "The number of workers must be maximized",
    ],
    why: "TSP requires visiting each city exactly once and returning to the starting city (Lecture Note 2, slide 10).",
  },
  {
    ch: 1,
    q: "Which benchmark problem concerns selecting valuable items under a capacity limit?",
    a: "Knapsack Problem",
    d: [
      "Shortest Path Problem",
      "Travelling Salesman Problem",
      "Vehicle Routing Problem",
    ],
    why: "The Knapsack Problem maximizes the value of selected items within a capacity restriction (Lecture Note 2, slide 15).",
  },
  {
    ch: 1,
    q: "Which resources are considered in scheduling problems?",
    a: "People, space, time and cost",
    d: [
      "Genes, alleles, chromosomes and loci",
      "Eggs, nests, birds and feathers",
      "Brightness, distance, light and attraction",
    ],
    why: "Scheduling aims to utilize people, space, time and cost effectively (Lecture Note 2, slide 13).",
  },
  {
    ch: 1,
    q: "Which is identified as a hard constraint in nurse scheduling?",
    a: "The required number of nurses",
    d: [
      "Nurse specialization",
      "Nurse workload preference",
      "Department allocation preference",
    ],
    why: "The number of nurses is explicitly classified as a hard constraint (Lecture Note 2, slide 14).",
  },
  {
    ch: 1,
    q: "Which is identified as a soft constraint in nurse scheduling?",
    a: "Nurse specialization",
    d: [
      "The compulsory shift requirement",
      "The required number of nurses",
      "The objective of the entire problem",
    ],
    why: "Nurse specialization is classified as a soft constraint in the scheduling example (Lecture Note 2, slide 14).",
  },
  {
    ch: 1,
    q: "What is the first main step in solving an optimization problem?",
    a: "Problem formulation",
    d: [
      "Fitness evaluation",
      "Solution mapping",
      "Computational optimization",
    ],
    why: "Problem formulation identifies the objective, variables and constraints before solution design (Lecture Note 2, slide 17).",
  },
  {
    ch: 1,
    q: "What is the purpose of solution mapping?",
    a: "To design the solution representation",
    d: [
      "To calculate final solution fitness",
      "To select the final best solution immediately",
      "To remove the problem objective",
    ],
    why: "Solution mapping is the second step and focuses on designing the representation (Lecture Note 2, slide 17).",
  },
  {
    ch: 1,
    q: "Which activity belongs to the final main optimization step?",
    a: "Fitness evaluation",
    d: [
      "Identifying decision variables",
      "Defining hard constraints",
      "Designing the initial representation",
    ],
    why: "The final solution step evaluates the fitness of the solution (Lecture Note 2, slide 17).",
  },

  // ==================================================
  // CHAPTER 2: GENETIC ALGORITHM
  // 30 MCQ
  // ==================================================

  {
    ch: 2,
    q: "What is the biological inspiration behind Genetic Algorithm?",
    a: "Natural selection and genetics",
    d: [
      "Cuckoo brood parasitism",
      "Firefly bioluminescence",
      "Bird flock movement",
    ],
    why: "GA is a search procedure based on natural selection and genetics (Topic 2, slide 4).",
  },
  {
    ch: 2,
    q: "What stores genetic information in the biological model?",
    a: "Chromosomes",
    d: ["Fitness values", "Loci", "Phenotypes"],
    why: "Genetic information is stored in chromosomes (Topic 2, slide 2).",
  },
  {
    ch: 2,
    q: "What is a gene?",
    a: "A part of a chromosome that codes for a property",
    d: [
      "The complete population of individuals",
      "The physical expression of all properties",
      "The position of a chromosome in a population",
    ],
    why: "Chromosomes are divided into genes that code for properties (Topic 2, slide 2).",
  },
  {
    ch: 2,
    q: "What is an allele?",
    a: "A possible form of a gene",
    d: [
      "A chromosome's fitness score",
      "A gene's position",
      "An entire population",
    ],
    why: "Alleles represent the possible forms of a gene for a property (Topic 2, slide 2).",
  },
  {
    ch: 2,
    q: "What does locus refer to?",
    a: "The position of a gene on a chromosome",
    d: [
      "The combination of all genes",
      "The physical expression of a gene",
      "The quality of a candidate solution",
    ],
    why: "Each gene has a unique chromosome position called a locus (Topic 2, slide 2).",
  },
  {
    ch: 2,
    q: "What is a genotype?",
    a: "The combination of genes",
    d: [
      "The physical expression of genes",
      "The mutation probability",
      "The environmental condition",
    ],
    why: "The genotype is the combination of genes in an organism (Topic 2, slide 3).",
  },
  {
    ch: 2,
    q: "What is a phenotype?",
    a: "The physical expression of genes",
    d: [
      "The position of a gene",
      "The set of algorithm parameters",
      "The complete search population",
    ],
    why: "Phenotype is the physical expression of genetic information and may be influenced by the environment (Topic 2, slide 3).",
  },
  {
    ch: 2,
    q: "Which factor can influence phenotype?",
    a: "Nutrition",
    d: [
      "Tournament size",
      "Crossover probability",
      "Population initialization",
    ],
    why: "Nutrition, temperature and humidity are listed as environmental influences on phenotype (Topic 2, slide 3).",
  },
  {
    ch: 2,
    q: "During which period was GA developed in the USA?",
    a: "The 1970s",
    d: ["The 1950s", "The 1990s", "The 2010s"],
    why: "The lecture identifies the 1970s as the development period of GA in the USA (Topic 2, slide 5).",
  },
  {
    ch: 2,
    q: "Who is associated with the original Simple Genetic Algorithm?",
    a: "J. Holland",
    d: ["Xin-She Yang", "Paul Lévy", "Rastrigin"],
    why: "Holland's original GA is known as the Simple Genetic Algorithm (Topic 2, slide 7).",
  },
  {
    ch: 2,
    q: "Which operation is traditionally emphasized in GA?",
    a: "Crossover",
    d: [
      "Light absorption",
      "Nest abandonment",
      "Lévy flight",
    ],
    why: "GA traditionally emphasizes combining information from good parents through crossover (Topic 2, slide 5).",
  },
  {
    ch: 2,
    q: "What is an advantage of GA when dealing with large search spaces?",
    a: "It can efficiently search for near-optimal solutions",
    d: [
      "It guarantees the global optimum in every run",
      "It eliminates the need for candidate evaluation",
      "It requires only one possible solution",
    ],
    why: "GA can explore large search spaces efficiently and find near-optimal solutions (Topic 2, slide 6).",
  },
  {
    ch: 2,
    q: "Which types of variables can GA handle?",
    a: "Continuous and discrete variables",
    d: [
      "Only continuous variables",
      "Only discrete variables",
      "Only biological variables",
    ],
    why: "GA can handle both continuous and discrete variables (Topic 2, slide 6).",
  },
  {
    ch: 2,
    q: "Which is a listed application of GA?",
    a: "Portfolio optimization",
    d: [
      "Host bird egg recognition",
      "Firefly lantern control",
      "Bioluminescent communication",
    ],
    why: "Portfolio optimization is one of the applications listed for GA (Topic 2, slide 6).",
  },
  {
    ch: 2,
    q: "What does a population contain in GA?",
    a: "A collection of potential solutions",
    d: [
      "Only the final optimal solution",
      "Only the problem constraints",
      "A collection of objective functions",
    ],
    why: "GA begins with a population of potential solutions represented as individuals or chromosomes (Topic 2, slide 7).",
  },
  {
    ch: 2,
    q: "What does fitness represent in GA?",
    a: "How well an individual solves the problem",
    d: [
      "The position of a gene",
      "The number of available operators",
      "The biological age of a parent",
    ],
    why: "Fitness measures the quality of each candidate solution (Topic 2, slide 7).",
  },
  {
    ch: 2,
    q: "Which individuals are more likely to be selected for reproduction?",
    a: "Individuals with better fitness",
    d: [
      "Individuals with the longest names",
      "Individuals with the highest mutation count",
      "Individuals with the lowest quality regardless of objective",
    ],
    why: "The evolutionary process gives fitter individuals a greater chance of reproduction (Topic 2, slide 7).",
  },
  {
    ch: 2,
    q: "What happens during crossover?",
    a: "Genetic information from parents is combined",
    d: [
      "Every chromosome is discarded",
      "The objective function is removed",
      "All constraints are converted into genes",
    ],
    why: "Crossover recombines parental genetic material to produce offspring (Topic 2, slides 5–7).",
  },
  {
    ch: 2,
    q: "Which mutation method is used in the Simple GA technical summary?",
    a: "Bitwise bit-flipping",
    d: [
      "Uniform crossover",
      "Fitness-proportionate selection",
      "N-point crossover",
    ],
    why: "The Simple GA uses bitwise bit-flipping with a fixed probability (Topic 2, slide 9).",
  },
  {
    ch: 2,
    q: "What representation is used in the Simple GA technical summary?",
    a: "Binary strings",
    d: [
      "Firefly brightness values",
      "Host bird nests",
      "Traffic signal schedules only",
    ],
    why: "Binary strings are identified as the representation of Simple GA (Topic 2, slide 9).",
  },
  {
    ch: 2,
    q: "Which parent selection mechanism is listed for Simple GA?",
    a: "Fitness-proportionate selection",
    d: [
      "Delete-worst-two replacement",
      "Uniform crossover",
      "Bit-flip mutation",
    ],
    why: "The Simple GA technical summary specifies fitness-proportionate parent selection (Topic 2, slide 9).",
  },
  {
    ch: 2,
    q: "What happens during survivor selection in the listed Simple GA model?",
    a: "All children replace the parents",
    d: [
      "All parents replace the children",
      "Only mutation probabilities survive",
      "All individuals are permanently removed",
    ],
    why: "The listed Simple GA uses complete replacement of parents by children (Topic 2, slide 9).",
  },
  {
    ch: 2,
    q: "What is encoding in GA?",
    a: "Mapping a problem solution into genotype space",
    d: [
      "Mapping genotype space back into the problem space",
      "Ranking individuals by fitness",
      "Removing undesirable parameters",
    ],
    why: "Encoding converts the problem representation into a genotype representation (Topic 2, slide 10).",
  },
  {
    ch: 2,
    q: "What is decoding?",
    a: "Converting a genotype representation back into the problem representation",
    d: [
      "Selecting the strongest parent",
      "Generating a mutation probability",
      "Combining two chromosomes",
    ],
    why: "Decoding is the inverse of encoding (Topic 2, slide 10).",
  },
  {
    ch: 2,
    q: "Which condition is compulsory in the ISP611 scheduling penalty example?",
    a: "The student must be assigned to an ISP611 class",
    d: [
      "The class must use the preferred Tuesday time slot",
      "The class must use a smart classroom",
      "The student must receive maximum fitness",
    ],
    why: "Class assignment is the hard constraint, while time and classroom preferences are soft constraints (Penalty GA, slide 2).",
  },
  {
    ch: 2,
    q: "Which is an example of a GA strategy parameter?",
    a: "Population size",
    d: [
      "The physical expression of genes",
      "The biological location of DNA",
      "The student's preferred classroom",
    ],
    why: "Population size is listed as an algorithm or strategy parameter (Parameter Setting, slide 3).",
  },
  {
    ch: 2,
    q: "When is parameter tuning performed?",
    a: "Before the algorithm runs",
    d: [
      "Only after every mutation",
      "During every crossover operation",
      "Only after the final solution is selected",
    ],
    why: "Parameter tuning is the offline process of setting values before execution (Parameter Setting, slides 7 and 19).",
  },
  {
    ch: 2,
    q: "Which parameter control method changes values without search feedback?",
    a: "Deterministic control",
    d: [
      "Adaptive control",
      "Self-adaptive control",
      "Fitness-proportionate selection",
    ],
    why: "Deterministic control modifies parameters using a rule without feedback from the search (Parameter Setting, slide 15).",
  },
  {
    ch: 2,
    q: "Which parameter control method uses search progress as feedback?",
    a: "Adaptive control",
    d: [
      "Deterministic control",
      "Offline parameter tuning",
      "Random initialization",
    ],
    why: "Adaptive control monitors search progress and uses feedback to change parameters (Parameter Setting, slide 15).",
  },
  {
    ch: 2,
    q: "What distinguishes self-adaptive parameter control?",
    a: "Parameter values are encoded into chromosomes and evolve",
    d: [
      "Parameters remain fixed before execution",
      "Parameters change only according to a counter",
      "Parameters are excluded from natural selection",
    ],
    why: "Self-adaptive control allows encoded parameters to undergo variation and selection together with solutions (Parameter Setting, slide 15).",
  },

  // ==================================================
  // CHAPTER 3: CUCKOO SEARCH
  // 15 MCQ
  // ==================================================

  {
    ch: 3,
    q: "Who developed Cuckoo Search in 2009?",
    a: "Yang and Deb",
    d: [
      "Holland and Goldberg",
      "Eiben and Smith",
      "Singh and Garg",
    ],
    why: "The Cuckoo Search lecture identifies Yang and Deb as its developers in 2009 (Topic 5, slide 4).",
  },
  {
    ch: 3,
    q: "How is Cuckoo Search classified?",
    a: "A nature-inspired metaheuristic algorithm",
    d: [
      "A deterministic scheduling rule",
      "A biological classification system",
      "An exhaustive enumeration method",
    ],
    why: "Cuckoo Search is introduced as a nature-inspired metaheuristic (Topic 5, slide 4).",
  },
  {
    ch: 3,
    q: "Which type of optimization problem is mentioned in the introduction to Cuckoo Search?",
    a: "Nonlinear optimization",
    d: [
      "Linear optimization only",
      "Unconstrained scheduling only",
      "Binary classification only",
    ],
    why: "The introductory slide associates Cuckoo Search with nonlinear optimization problems (Topic 5, slide 4).",
  },
  {
    ch: 3,
    q: "What natural behaviour inspires Cuckoo Search?",
    a: "Brood parasitism",
    d: [
      "Natural selection of chromosomes",
      "Bioluminescent attraction",
      "Collective bird flight",
    ],
    why: "Cuckoo Search is inspired by the brood parasitism of cuckoo species (Topic 5, slide 4).",
  },
  {
    ch: 3,
    q: "Where do cuckoos place their eggs in the biological model?",
    a: "In the nests of other birds",
    d: [
      "Only in their own nests",
      "In randomly selected food sources",
      "Only in abandoned nests",
    ],
    why: "Cuckoos lay their eggs in host bird nests (Topic 5, slide 4).",
  },
  {
    ch: 3,
    q: "What characteristic helps cuckoo eggs resemble host eggs?",
    a: "The cuckoo's specialized egg production",
    d: [
      "The use of genetic crossover",
      "The movement of host birds towards light",
      "The reduction of light absorption",
    ],
    why: "Cuckoos are described as being specialized in producing eggs similar to those of host birds (Topic 5, slide 4).",
  },
  {
    ch: 3,
    q: "What may a host bird do after discovering an alien egg?",
    a: "Throw away the egg or abandon the nest",
    d: [
      "Always retain the egg",
      "Perform crossover with the egg",
      "Increase the brightness of the egg",
    ],
    why: "Host birds may reject foreign eggs or abandon their nests (Topic 5, slide 6).",
  },
  {
    ch: 3,
    q: "Which behaviours are associated with cuckoo optimization in the lecture?",
    a: "Survival, immigration and nesting",
    d: [
      "Selection, crossover and mutation",
      "Brightness, attraction and absorption",
      "Encoding, decoding and replacement",
    ],
    why: "The lecture associates cuckoo optimization with survival, immigration and nesting behaviour (Topic 5, slide 6).",
  },
  {
    ch: 3,
    q: "How many eggs does each cuckoo lay at a time under the stated algorithm assumptions?",
    a: "One egg",
    d: [
      "Two eggs",
      "One egg for every available nest",
      "An unlimited number of eggs",
    ],
    why: "The first assumption states that each cuckoo lays one egg at a time (Topic 5, slide 8).",
  },
  {
    ch: 3,
    q: "How is a nest selected for a cuckoo egg under the first assumption?",
    a: "Randomly",
    d: [
      "By chromosome crossover",
      "By firefly brightness",
      "By lecturer preference",
    ],
    why: "The first assumption places the cuckoo egg in a randomly selected nest (Topic 5, slide 8).",
  },
  {
    ch: 3,
    q: "Which nests are carried into the next iteration?",
    a: "Nests containing high-quality eggs",
    d: [
      "Only nests containing rejected eggs",
      "Only nests selected first",
      "All abandoned nests regardless of quality",
    ],
    why: "The second assumption retains nests containing quality eggs for the next iteration (Topic 5, slide 8).",
  },
  {
    ch: 3,
    q: "What is assumed about the number of host nests?",
    a: "It is usually fixed",
    d: [
      "It must double every iteration",
      "It must decrease after every egg",
      "It must always equal zero initially",
    ],
    why: "The third assumption states that the number of available nests is usually fixed (Topic 5, slide 8).",
  },
  {
    ch: 3,
    q: "What does the host discovery probability concern?",
    a: "The possibility of discovering an alien egg",
    d: [
      "The probability of chromosome crossover",
      "The probability of firefly attraction",
      "The probability of increasing population size",
    ],
    why: "The host has a certain probability of discovering an alien cuckoo egg (Topic 5, slide 8).",
  },
  {
    ch: 3,
    q: "Which mechanism is used to update solutions in Cuckoo Search?",
    a: "Lévy flights",
    d: [
      "Bit-flip mutation only",
      "Fitness-proportionate crossover",
      "Light intensity ranking only",
    ],
    why: "The Cuckoo Search slides identify Lévy flights as a solution update mechanism (Topic 5, slides 6–10).",
  },
  {
    ch: 3,
    q: "What characterizes a Lévy flight?",
    a: "A random walk with probability-distributed step lengths",
    d: [
      "A search with permanently fixed step lengths",
      "A binary chromosome representation",
      "A compulsory deterministic movement rule",
    ],
    why: "A Lévy flight is described as a random walk whose step lengths follow a probability distribution (Topic 5, slides 8–10).",
  },

  // ==================================================
  // CHAPTER 4: FIREFLY ALGORITHM
  // 15 MCQ
  // ==================================================

  {
    ch: 4,
    q: "Who proposed the Firefly Algorithm?",
    a: "Xin-She Yang",
    d: ["J. Holland", "Paul Lévy", "D. Goldberg"],
    why: "The Firefly Algorithm was proposed by Xin-She Yang in 2007/2008 (Topic 6, slide 6).",
  },
  {
    ch: 4,
    q: "What natural behaviour inspires Firefly Algorithm?",
    a: "Social behaviour and flashing attraction of fireflies",
    d: [
      "Egg laying in host nests",
      "Chromosome inheritance",
      "Collective ant nesting",
    ],
    why: "FA mimics the social behaviour and bioluminescent communication of fireflies (Topic 6, slides 4–6).",
  },
  {
    ch: 4,
    q: "What are the light-producing organs of fireflies called?",
    a: "Lanterns",
    d: ["Loci", "Alleles", "Chromosomes"],
    why: "Bioluminescent reactions take place in light-producing organs called lanterns (Topic 6, slide 5).",
  },
  {
    ch: 4,
    q: "What initiates light production in firefly lanterns?",
    a: "Signals from the central nervous system",
    d: [
      "Host nest discovery",
      "Genetic crossover probability",
      "The distance between candidate chromosomes",
    ],
    why: "Lantern light production is initiated by signals from the firefly's central nervous system (Topic 6, slide 5).",
  },
  {
    ch: 4,
    q: "How are fireflies treated under the first FA rule?",
    a: "All fireflies are unisex",
    d: [
      "Only male fireflies can move",
      "Only female fireflies can attract others",
      "Fireflies are separated into parent chromosomes",
    ],
    why: "The first idealized rule assumes that all fireflies are unisex (Topic 6, slide 7).",
  },
  {
    ch: 4,
    q: "Which factors determine firefly attractiveness?",
    a: "Brightness and distance",
    d: [
      "Chromosome length and mutation rate",
      "Nest quantity and egg discovery",
      "Population size and tournament size only",
    ],
    why: "Attractiveness is associated with brightness and the distance between fireflies (Topic 6, slide 7).",
  },
  {
    ch: 4,
    q: "What happens when no brighter firefly is available?",
    a: "The firefly moves randomly",
    d: [
      "The firefly must stop permanently",
      "The firefly performs chromosome crossover",
      "The firefly abandons a host nest",
    ],
    why: "The second FA rule specifies random movement when no brighter firefly is available (Topic 6, slide 7).",
  },
  {
    ch: 4,
    q: "What is firefly brightness associated with?",
    a: "The objective function",
    d: [
      "The number of host nests",
      "The chromosome locus",
      "The tournament size",
    ],
    why: "The third FA rule associates brightness with the objective function (Topic 6, slide 7).",
  },
  {
    ch: 4,
    q: "What happens to light intensity as distance increases?",
    a: "It decreases",
    d: [
      "It always increases",
      "It remains permanently constant",
      "It becomes a mutation probability",
    ],
    why: "The lecture states that light density decreases as distance increases (Topic 6, slide 7).",
  },
  {
    ch: 4,
    q: "What does the light absorption coefficient describe?",
    a: "The absorption of light affecting attractiveness",
    d: [
      "The number of genes undergoing mutation",
      "The probability of discovering alien eggs",
      "The number of cities in a route",
    ],
    why: "The light absorption coefficient is a parameter in the attractiveness relationship (Topic 6, slide 9).",
  },
  {
    ch: 4,
    q: "When is attractiveness at its maximum in the stated relationship?",
    a: "When the distance is zero",
    d: [
      "When the distance is greatest",
      "When the maximum iteration is reached",
      "When the population contains no fireflies",
    ],
    why: "Maximum attractiveness is defined at zero distance (Topic 6, slide 9).",
  },
  {
    ch: 4,
    q: "What is performed after new firefly solutions are evaluated?",
    a: "Light intensity is updated",
    d: [
      "All constraints are removed",
      "Every host nest is abandoned",
      "All chromosomes are decoded",
    ],
    why: "The FA flowchart updates light intensity after evaluating new solutions (Topic 6, slide 10).",
  },
  {
    ch: 4,
    q: "Which is a listed application of Firefly Algorithm?",
    a: "Object tracking",
    d: [
      "Biological egg identification",
      "Chromosome locus classification",
      "Firefly species naming",
    ],
    why: "Object tracking is explicitly listed as an area benefiting from FA (Topic 6, slide 11).",
  },
  {
    ch: 4,
    q: "What was combined with FA in the river pollution prediction example?",
    a: "A backpropagation neural network",
    d: [
      "A host bird nesting model",
      "A fitness-proportionate selection mechanism",
      "A binary knapsack representation",
    ],
    why: "The research example combines FA with BPNN for river pollution prediction (Topic 6, slide 12).",
  },
  {
    ch: 4,
    q: "What is a limitation of the standard Firefly Algorithm?",
    a: "It may become trapped in local optima",
    d: [
      "It cannot perform local search",
      "It cannot evaluate an objective function",
      "It cannot represent candidate solutions",
    ],
    why: "FA is powerful in local search but may become trapped in local optima, limiting global search (Topic 6, slide 14).",
  },
];

export const TF: Tf[] = [
  // ==================================================
  // CHAPTER 1: 20 TRUE/FALSE
  // ==================================================

  {
    ch: 1,
    s: "Optimization is concerned with finding minima and maxima of functions.",
    t: true,
    why: "Optimization seeks minimum or maximum function values subject to constraints (Lecture Note 1, slide 6).",
  },
  {
    ch: 1,
    s: "Optimization is restricted to maximization problems.",
    t: false,
    why: "Optimization includes both minimization and maximization (Lecture Note 1, slide 9).",
  },
  {
    ch: 1,
    s: "Optimization is relevant to machine learning and artificial intelligence.",
    t: true,
    why: "The introduction identifies optimization as relevant to these computing fields (Lecture Note 1, slide 7).",
  },
  {
    ch: 1,
    s: "Constraints are unrelated to the process of selecting the best solution.",
    t: false,
    why: "Constraints define limitations that must be considered during optimization (Lecture Note 1, slide 7).",
  },
  {
    ch: 1,
    s: "Supply chain optimization can reduce operational costs.",
    t: true,
    why: "Supply chain optimization aims to cut costs and improve efficiency (Lecture Note 1, slide 12).",
  },
  {
    ch: 1,
    s: "Urban design optimization is concerned exclusively with crop production.",
    t: false,
    why: "Urban design concerns city layout, land use, transportation and infrastructure (Lecture Note 1, slide 13).",
  },
  {
    ch: 1,
    s: "Livestock management is included among agricultural optimization applications.",
    t: true,
    why: "The slides include effective livestock management for meat and dairy production (Lecture Note 1, slide 14).",
  },
  {
    ch: 1,
    s: "Healthcare optimization excludes the allocation of medical equipment.",
    t: false,
    why: "Medical equipment is one of the resources considered in healthcare allocation (Lecture Note 1, slide 15).",
  },
  {
    ch: 1,
    s: "Benchmarking provides a systematic method for comparing algorithms.",
    t: true,
    why: "Benchmarking supports systematic assessment and comparison in computational optimization (Lecture Note 2, slide 6).",
  },
  {
    ch: 1,
    s: "Benchmark functions are always more complex than benchmark problems.",
    t: false,
    why: "Benchmark functions are generally simpler, while benchmark problems often include practical complexities (Lecture Note 2, slide 4).",
  },
  {
    ch: 1,
    s: "Benchmark problems may involve multiple objectives.",
    t: true,
    why: "The comparison includes both single-objective and multi-objective benchmark problems (Lecture Note 2, slide 4).",
  },
  {
    ch: 1,
    s: "The Rastrigin function is described as a linear unimodal function.",
    t: false,
    why: "Rastrigin is described as nonlinear and multimodal (Lecture Note 2, slide 5).",
  },
  {
    ch: 1,
    s: "A fast solution is desirable when solving the Shortest Path Problem.",
    t: true,
    why: "The shortest path discussion emphasizes the need for a fast solution (Lecture Note 2, slide 8).",
  },
  {
    ch: 1,
    s: "The Travelling Salesman Problem does not require returning to the origin city.",
    t: false,
    why: "Returning to the origin is part of the stated TSP requirement (Lecture Note 2, slide 10).",
  },
  {
    ch: 1,
    s: "Scheduling problems can involve equipment and task assignments.",
    t: true,
    why: "Equipment schedules, tasks and assignments are listed scheduling activities (Lecture Note 2, slide 13).",
  },
  {
    ch: 1,
    s: "The Knapsack Problem requires selecting every available item.",
    t: false,
    why: "The Knapsack Problem involves choosing a subset of items under a capacity limit (Lecture Note 2, slide 15).",
  },
  {
    ch: 1,
    s: "Problem formulation includes identifying the objective function.",
    t: true,
    why: "The objective function is one of the components of problem formulation (Lecture Note 2, slide 17).",
  },
  {
    ch: 1,
    s: "Computational optimization is performed before problem formulation in the four-step framework.",
    t: false,
    why: "Problem formulation is step one and computational optimization is step three (Lecture Note 2, slide 17).",
  },
  {
    ch: 1,
    s: "Price, weight and priority are considered in the picnic optimization example.",
    t: true,
    why: "The picnic example includes these characteristics when describing candidate items (Lecture Note 2, slides 19–20).",
  },
  {
    ch: 1,
    s: "The juice optimization example considers fruit type as its only characteristic.",
    t: false,
    why: "The example also considers freshness, water, sugar, ice and milk (Lecture Note 2, slides 21–22).",
  },

  // ==================================================
  // CHAPTER 2: 20 TRUE/FALSE
  // ==================================================

  {
    ch: 2,
    s: "Chromosomes are composed of DNA.",
    t: true,
    why: "The biological background identifies DNA as the material forming chromosomes (Topic 2, slide 2).",
  },
  {
    ch: 2,
    s: "A locus refers to the entire combination of genes.",
    t: false,
    why: "A locus is a gene's position, while genotype refers to the combination of genes (Topic 2, slides 2–3).",
  },
  {
    ch: 2,
    s: "Recessive alleles may survive for generations without being expressed.",
    t: true,
    why: "The genetics slide describes how recessive alleles can persist without expression (Topic 2, slide 3).",
  },
  {
    ch: 2,
    s: "GA is based on the principle of firefly light attraction.",
    t: false,
    why: "GA is based on natural selection and genetics (Topic 2, slide 4).",
  },
  {
    ch: 2,
    s: "Evolution can be viewed as an optimization process.",
    t: true,
    why: "The slides describe organisms adapting to their environment as an optimization process (Topic 2, slide 4).",
  },
  {
    ch: 2,
    s: "GA cannot handle noisy or incomplete data.",
    t: false,
    why: "Robustness against noisy or incomplete data is identified as a GA advantage (Topic 2, slide 6).",
  },
  {
    ch: 2,
    s: "Robot path planning is a possible GA application.",
    t: true,
    why: "Robot path planning and control are listed GA applications (Topic 2, slide 6).",
  },
  {
    ch: 2,
    s: "Simple GA begins by performing mutation before generating a population.",
    t: false,
    why: "The algorithm first generates an initial population of random individuals (Topic 2, slide 8).",
  },
  {
    ch: 2,
    s: "Simple GA evaluates the fitness of every individual in its population.",
    t: true,
    why: "Fitness computation for every individual is included in the Simple GA loop (Topic 2, slide 8).",
  },
  {
    ch: 2,
    s: "Crossover and mutation are identical operations.",
    t: false,
    why: "The Simple GA distinguishes recombination between parents from mutation of genes (Topic 2, slide 8).",
  },
  {
    ch: 2,
    s: "Uniform crossover is listed as a possible Simple GA recombination method.",
    t: true,
    why: "The technical summary lists N-point and uniform crossover (Topic 2, slide 9).",
  },
  {
    ch: 2,
    s: "Decoding converts phenotype space into genotype space.",
    t: false,
    why: "Encoding performs that mapping, while decoding performs the inverse (Topic 2, slide 10).",
  },
  {
    ch: 2,
    s: "The smart classroom preference is a soft constraint in the penalty example.",
    t: true,
    why: "The smart classroom condition is explicitly listed as a soft constraint (Penalty GA, slide 2).",
  },
  {
    ch: 2,
    s: "Soft constraint violations cannot affect fitness in the penalty example.",
    t: false,
    why: "The example applies fitness penalties when soft preferences are not fulfilled (Penalty GA, slide 2).",
  },
  {
    ch: 2,
    s: "Tournament size can be an evolutionary algorithm parameter.",
    t: true,
    why: "Tournament size is listed among strategy parameters (Parameter Setting, slide 3).",
  },
  {
    ch: 2,
    s: "The best parameter values must remain suitable throughout every evolutionary run.",
    t: false,
    why: "The slides explain that optimal parameter values may vary during execution (Parameter Setting, slide 6).",
  },
  {
    ch: 2,
    s: "Parameter interactions can make exhaustive parameter testing impractical.",
    t: true,
    why: "Parameters may interact, making exhaustive search time-consuming and impractical (Parameter Setting, slide 8).",
  },
  {
    ch: 2,
    s: "Small mutation steps are recommended for early exploration instead of later fine-tuning in the given example.",
    t: false,
    why: "The example uses large early mutation steps for exploration and smaller late steps for fine-tuning (Parameter Setting, slide 9).",
  },
  {
    ch: 2,
    s: "Parameter control can operate at population and individual levels.",
    t: true,
    why: "Population and individual levels are included in the scope of parameter control (Parameter Setting, slide 16).",
  },
  {
    ch: 2,
    s: "Online parameter setting fixes every parameter before execution and never updates it.",
    t: false,
    why: "Online parameter setting dynamically or adaptively updates parameters during execution (Parameter Setting, slide 19).",
  },

  // ==================================================
  // CHAPTER 3: 10 TRUE/FALSE
  // ==================================================

  {
    ch: 3,
    s: "Cuckoo Search was developed in 2009.",
    t: true,
    why: "The introduction attributes the algorithm to Yang and Deb in 2009 (Topic 5, slide 4).",
  },
  {
    ch: 3,
    s: "Cuckoo Search is inspired by the flashing communication of fireflies.",
    t: false,
    why: "Cuckoo Search is inspired by cuckoo brood parasitism (Topic 5, slide 4).",
  },
  {
    ch: 3,
    s: "Cuckoo breeding behaviour is simulated in the algorithm.",
    t: true,
    why: "The algorithm is based on the simulation of cuckoo breeding strategies (Topic 5, slide 4).",
  },
  {
    ch: 3,
    s: "Host birds are assumed to accept every alien egg without exception.",
    t: false,
    why: "Host birds may discover foreign eggs and reject them or abandon their nests (Topic 5, slide 6).",
  },
  {
    ch: 3,
    s: "Cuckoo eggs may survive in the nests of other birds.",
    t: true,
    why: "Survival of cuckoo eggs in host nests is part of the biological inspiration (Topic 5, slide 6).",
  },
  {
    ch: 3,
    s: "The first Cuckoo Search assumption requires each cuckoo to lay several eggs simultaneously.",
    t: false,
    why: "The first assumption specifies one egg at a time (Topic 5, slide 8).",
  },
  {
    ch: 3,
    s: "The quality of eggs influences which nests are retained.",
    t: true,
    why: "High-quality eggs are associated with nests carried into the next iteration (Topic 5, slide 8).",
  },
  {
    ch: 3,
    s: "The number of nests must increase continuously throughout the search.",
    t: false,
    why: "The number of host nests is usually fixed under the stated assumptions (Topic 5, slide 8).",
  },
  {
    ch: 3,
    s: "Lévy flights involve random walks.",
    t: true,
    why: "The lecture describes Lévy flights as random walks with probability-distributed step lengths (Topic 5, slides 6–10).",
  },
  {
    ch: 3,
    s: "Discovered alien eggs or abandoned nests can never be replaced.",
    t: false,
    why: "The algorithm assumptions allow replacement following discovery or abandonment (Topic 5, slide 8).",
  },

  // ==================================================
  // CHAPTER 4: 10 TRUE/FALSE
  // ==================================================

  {
    ch: 4,
    s: "Metaheuristic methods can produce reasonable solutions without guaranteeing optimality.",
    t: true,
    why: "The recap explains that these approximate methods do not guarantee optimality but can produce acceptable solutions (Topic 6, slide 3).",
  },
  {
    ch: 4,
    s: "Metaheuristic search excludes randomness.",
    t: false,
    why: "The lecture describes randomness as a property of the search mechanism (Topic 6, slide 3).",
  },
  {
    ch: 4,
    s: "Most fireflies produce short and rhythmic flashes.",
    t: true,
    why: "Short rhythmic flashes are identified as a characteristic of firefly behaviour (Topic 6, slide 4).",
  },
  {
    ch: 4,
    s: "Adult fireflies are unable to control their bioluminescence.",
    t: false,
    why: "Adults of many species can control their bioluminescence to emit distinct flashes (Topic 6, slide 5).",
  },
  {
    ch: 4,
    s: "Firefly flash signals may deter potential predators.",
    t: true,
    why: "Conspicuous flash signals may discourage potential predators (Topic 6, slide 5).",
  },
  {
    ch: 4,
    s: "The Firefly Algorithm is described as a completely deterministic algorithm.",
    t: false,
    why: "FA is described as a stochastic nature-inspired algorithm that uses randomization (Topic 6, slide 6).",
  },
  {
    ch: 4,
    s: "The Firefly Algorithm ranks solution fitness to identify the current best solution.",
    t: true,
    why: "Fitness ranking and identification of the current best appear in the FA flowchart (Topic 6, slide 10).",
  },
  {
    ch: 4,
    s: "Firefly Algorithm has no reported applications in engineering.",
    t: false,
    why: "Engineering is listed as an area benefiting from FA (Topic 6, slide 11).",
  },
  {
    ch: 4,
    s: "Random attraction and neighborhood search have been used to improve the exploration-exploitation balance of FA.",
    t: true,
    why: "The reported enhancement uses random attraction and neighborhood search strategies to balance both search abilities (Topic 6, slide 13).",
  },
  {
    ch: 4,
    s: "Attractiveness and randomization coefficients have no influence on FA convergence.",
    t: false,
    why: "Both coefficients are identified as important to convergence speed and algorithm behaviour (Topic 6, slide 14).",
  },
];