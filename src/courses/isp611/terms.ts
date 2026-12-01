import type { Term } from "../types";

export const TERMS: Term[] = [
  // ==================================================
  // CHAPTER 1: INTRODUCTION TO OPTIMIZATION
  // ==================================================

  {
    ch: 1,
    term: "Optimization",
    def: "The process of finding variable values that produce the best performance.",
  },
  {
    ch: 1,
    term: "Objective Function",
    def: "A function representing the quantity to be maximized or minimized.",
  },
  {
    ch: 1,
    term: "Decision Variable",
    def: "A variable whose value determines the outcome of a solution.",
  },
  {
    ch: 1,
    term: "Constraint",
    def: "A condition or limitation considered during optimization.",
  },
  {
    ch: 1,
    term: "Hard Constraint",
    def: "A compulsory condition that must be fulfilled.",
  },
  {
    ch: 1,
    term: "Soft Constraint",
    def: "A desirable condition that is not compulsory.",
  },
  {
    ch: 1,
    term: "Minimization",
    def: "Finding the smallest desirable value of an objective function.",
  },
  {
    ch: 1,
    term: "Maximization",
    def: "Finding the largest desirable value of an objective function.",
  },
  {
    ch: 1,
    term: "Optimal Solution",
    def: "The best solution to an optimization problem.",
  },
  {
    ch: 1,
    term: "Candidate Solution",
    def: "A potential solution that can be evaluated during optimization.",
  },
  {
    ch: 1,
    term: "Benchmarking",
    def: "A systematic method of assessing and comparing optimization algorithms.",
  },
  {
    ch: 1,
    term: "Benchmark Function",
    def: "A mathematical test function used to evaluate algorithm performance.",
  },
  {
    ch: 1,
    term: "Benchmark Problem",
    def: "A broader optimization scenario used to evaluate practical algorithm effectiveness.",
  },
  {
    ch: 1,
    term: "Rastrigin Function",
    def: "A nonlinear, non-convex and multimodal mathematical benchmark function.",
  },
  {
    ch: 1,
    term: "Shortest Path Problem (SPP)",
    def: "Finding a path between two vertices that minimizes total edge weight.",
  },
  {
    ch: 1,
    term: "Travelling Salesman Problem (TSP)",
    def: "Finding the shortest route that visits each city once and returns to the origin.",
  },
  {
    ch: 1,
    term: "Vehicle Routing Problem (VRP)",
    def: "A routing-related benchmark optimization problem.",
  },
  {
    ch: 1,
    term: "Knapsack Problem",
    def: "Selecting items to maximize total value without exceeding a capacity limit.",
  },
  {
    ch: 1,
    term: "Scheduling Problem",
    def: "An optimization problem involving the utilization of people, space, time and cost.",
  },
  {
    ch: 1,
    term: "Problem Formulation",
    def: "Identifying the objective function, decision variables and constraints.",
  },
  {
    ch: 1,
    term: "Solution Mapping",
    def: "Designing a representation for candidate solutions.",
  },
  {
    ch: 1,
    term: "Computational Optimization",
    def: "Applying an algorithm or computational technique to solve an optimization problem.",
  },
  {
    ch: 1,
    term: "Fitness Evaluation",
    def: "Assessing the quality of a candidate solution.",
  },

  // ==================================================
  // CHAPTER 2: GENETIC ALGORITHM
  // ==================================================

  {
    ch: 2,
    term: "Genetic Algorithm (GA)",
    def: "A search procedure inspired by natural selection and genetics.",
  },
  {
    ch: 2,
    term: "Simple Genetic Algorithm (SGA)",
    def: "Holland's original GA using binary representation, selection, crossover and mutation.",
  },
  {
    ch: 2,
    term: "Chromosome",
    def: "A structure containing genes that represents an individual or candidate solution.",
  },
  {
    ch: 2,
    term: "Gene",
    def: "A part of a chromosome that codes for a property.",
  },
  {
    ch: 2,
    term: "Allele",
    def: "A possible form or value of a gene.",
  },
  {
    ch: 2,
    term: "Locus",
    def: "The position of a gene on a chromosome.",
  },
  {
    ch: 2,
    term: "Genotype",
    def: "The combination of genes representing genetic information.",
  },
  {
    ch: 2,
    term: "Phenotype",
    def: "The physical expression of genes, influenced by environmental factors.",
  },
  {
    ch: 2,
    term: "Recessive Allele",
    def: "An allele that may survive across generations without being expressed.",
  },
  {
    ch: 2,
    term: "Population",
    def: "A collection of individuals or potential solutions.",
  },
  {
    ch: 2,
    term: "Individual",
    def: "A candidate solution represented within the population.",
  },
  {
    ch: 2,
    term: "Fitness",
    def: "A measure of how well an individual solves the problem.",
  },
  {
    ch: 2,
    term: "Encoding",
    def: "Mapping a problem solution from phenotype space into genotype space.",
  },
  {
    ch: 2,
    term: "Decoding",
    def: "The inverse mapping from genotype space into the problem representation.",
  },
  {
    ch: 2,
    term: "Binary Representation",
    def: "Representing chromosomes using zeros and ones.",
  },
  {
    ch: 2,
    term: "Discrete Representation",
    def: "Representing candidate solutions using discrete gene values.",
  },
  {
    ch: 2,
    term: "Parent Selection",
    def: "Choosing individuals from the population for reproduction.",
  },
  {
    ch: 2,
    term: "Crossover",
    def: "Combining genetic information from parents to produce offspring.",
  },
  {
    ch: 2,
    term: "Mutation",
    def: "Introducing changes into the genes of an individual.",
  },
  {
    ch: 2,
    term: "Bit-Flip Mutation",
    def: "A mutation method that changes binary gene values.",
  },
  {
    ch: 2,
    term: "Offspring",
    def: "New individuals produced through evolutionary reproduction.",
  },
  {
    ch: 2,
    term: "Survivor Selection",
    def: "Determining which individuals remain in the population.",
  },
  {
    ch: 2,
    term: "Fitness-Proportionate Selection",
    def: "A parent selection mechanism based on individual fitness.",
  },
  {
    ch: 2,
    term: "Penalty",
    def: "An adjustment to fitness associated with an unfulfilled constraint or preference.",
  },
  {
    ch: 2,
    term: "Algorithm Parameter",
    def: "A setting that influences the behaviour and performance of an algorithm.",
  },
  {
    ch: 2,
    term: "Strategy Parameter",
    def: "Another name for an algorithm parameter used to guide evolutionary search.",
  },
  {
    ch: 2,
    term: "Population Size",
    def: "The number of individuals in a population.",
  },
  {
    ch: 2,
    term: "Crossover Probability",
    def: "The probability of performing crossover between selected individuals.",
  },
  {
    ch: 2,
    term: "Mutation Probability",
    def: "The probability of applying mutation to a gene.",
  },
  {
    ch: 2,
    term: "Parameter Tuning",
    def: "Setting algorithm parameter values before execution.",
  },
  {
    ch: 2,
    term: "Parameter Control",
    def: "Changing algorithm parameter values during execution.",
  },
  {
    ch: 2,
    term: "Deterministic Control",
    def: "Changing parameter values using a predefined rule without search feedback.",
  },
  {
    ch: 2,
    term: "Adaptive Control",
    def: "Changing parameter values using feedback from search progress.",
  },
  {
    ch: 2,
    term: "Self-Adaptive Control",
    def: "Encoding parameter values in chromosomes so they evolve with solutions.",
  },
  {
    ch: 2,
    term: "Offline Parameter Setting",
    def: "Fixing parameter values before algorithm execution.",
  },
  {
    ch: 2,
    term: "Online Parameter Setting",
    def: "Updating parameter values dynamically or adaptively during execution.",
  },
  {
    ch: 2,
    term: "Exploration",
    def: "Searching the solution space for potential solutions.",
  },
  {
    ch: 2,
    term: "Fine-Tuning",
    def: "Making smaller adjustments to improve an existing candidate solution.",
  },

  // ==================================================
  // CHAPTER 3: CUCKOO SEARCH
  // ==================================================

  {
    ch: 3,
    term: "Cuckoo Search",
    def: "A nature-inspired metaheuristic developed by Yang and Deb in 2009.",
  },
  {
    ch: 3,
    term: "Brood Parasitism",
    def: "The breeding behaviour of laying eggs in the nests of other birds.",
  },
  {
    ch: 3,
    term: "Host Bird",
    def: "A bird whose nest receives a cuckoo egg.",
  },
  {
    ch: 3,
    term: "Host Nest",
    def: "A nest in which a cuckoo may place its egg.",
  },
  {
    ch: 3,
    term: "Alien Egg",
    def: "An egg placed in a nest that does not belong to the host bird.",
  },
  {
    ch: 3,
    term: "Egg Quality",
    def: "A quality measure used to determine which nests should be retained.",
  },
  {
    ch: 3,
    term: "Nest Abandonment",
    def: "A host bird leaving its nest after discovering an unfamiliar egg.",
  },
  {
    ch: 3,
    term: "Discovery Probability",
    def: "The probability that a host bird discovers an alien egg.",
  },
  {
    ch: 3,
    term: "Lévy Flight",
    def: "A random walk in which step lengths follow a probability distribution.",
  },
  {
    ch: 3,
    term: "Solution Replacement",
    def: "Replacing solutions associated with rejected eggs or abandoned nests.",
  },

  // ==================================================
  // CHAPTER 4: FIREFLY ALGORITHM
  // ==================================================

  {
    ch: 4,
    term: "Firefly Algorithm (FA)",
    def: "A stochastic nature-inspired metaheuristic based on firefly social behaviour.",
  },
  {
    ch: 4,
    term: "Bioluminescence",
    def: "The biological production of light used in firefly communication.",
  },
  {
    ch: 4,
    term: "Lantern",
    def: "The light-producing organ of a firefly.",
  },
  {
    ch: 4,
    term: "Brightness",
    def: "A firefly characteristic associated with the objective function.",
  },
  {
    ch: 4,
    term: "Attractiveness",
    def: "The attraction between fireflies based on brightness and distance.",
  },
  {
    ch: 4,
    term: "Maximum Attractiveness",
    def: "The attractiveness value when the distance between fireflies is zero.",
  },
  {
    ch: 4,
    term: "Light Absorption Coefficient",
    def: "A parameter describing light absorption in the attractiveness relationship.",
  },
  {
    ch: 4,
    term: "Cartesian Distance",
    def: "The distance between the positions of two fireflies.",
  },
  {
    ch: 4,
    term: "Random Movement",
    def: "Movement performed when no brighter firefly is available.",
  },
  {
    ch: 4,
    term: "Randomization Coefficient",
    def: "A Firefly Algorithm parameter influencing random search behaviour and convergence.",
  },
  {
    ch: 4,
    term: "Metaheuristic",
    def: "An approximate optimization method using randomness and educated search decisions.",
  },
  {
    ch: 4,
    term: "Exploitation",
    def: "Improving solutions using information from the existing search.",
  },
  {
    ch: 4,
    term: "Local Search",
    def: "Searching for improved solutions within a local region of the solution space.",
  },
  {
    ch: 4,
    term: "Global Search",
    def: "Searching more broadly across the solution space.",
  },
  {
    ch: 4,
    term: "Local Optimum",
    def: "A locally good solution in which a search algorithm may become trapped.",
  },
  {
    ch: 4,
    term: "Convergence Speed",
    def: "The rate at which an algorithm approaches its resulting solution.",
  },
  {
    ch: 4,
    term: "Equality Constraint",
    def: "A constraint requiring an equality condition to be satisfied.",
  },
  {
    ch: 4,
    term: "Inequality Constraint",
    def: "A constraint expressed using an inequality condition.",
  },
  {
    ch: 4,
    term: "Boundary Constraint",
    def: "A restriction defining lower and upper limits for decision variables.",
  },
];