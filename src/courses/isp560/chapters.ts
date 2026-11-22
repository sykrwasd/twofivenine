import type { Chapter } from "../types";

// Notes condensed from the ISP560 lecture slides (Dr Azlin Ahmad, Dr Nor Nadiah Yusof).
// Formulas that are pictures on the slides are written out here; slide numbers are in the headings.

export const CHAPTERS: Chapter[] = [
  {
    n: 1,
    title: "Introduction to Machine Learning",
    files: ["Chapter 1_Introduction to Machine Learning.pptx"],
    summary: "Biological vs artificial neurons, what ML is, network architecture, the 10 characteristics of ML, and supervised vs unsupervised vs reinforcement learning.",
    blocks: [
      { k: "h", t: "Biological neuron (slides 4–5)" },
      {
        k: "ul",
        items: [
          "About **10 billion neurons** in the human cortex, each connected to **several thousand** other neurons.",
          "Most neurons encode their output as a series of brief electrical pulses (**spikes / action potentials**).",
          "**Dendrites**: branches that **receive** signals from other neurons.",
          "**Soma**: the neuron's cell body. **Nucleus**: the command centre of the cell.",
          "**Axon**: nerve fibre that carries impulses **away** from the cell body.",
          "**Axon terminal button**: knobs at the end of the axon that release **neurotransmitters**.",
        ],
      },
      { k: "h", t: "Artificial neuron (slides 6–9)" },
      {
        k: "p",
        t: "An information-processing system with performance characteristics in common with biological neural networks: it takes many input signals, processes them, and outputs them to solve a task it was trained for. Also called **connectionist models** or **parallel distributed processors**.",
      },
      { k: "p", t: "ANNs are based on five assumptions:" },
      {
        k: "ul",
        items: [
          "Information processing occurs at **neurons** (nodes, processing elements, units).",
          "Signals are passed over **connection links**.",
          "Each link has an associated **weight** (synapse) that multiplies the signal.",
          "Each neuron applies an **activation function** (usually nonlinear) to its net input to get its output.",
          "A **learning rule** adapts the weights to solve a task.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Part", "Role"],
          ["Input layer", "Receives the inputs"],
          ["Hidden layer", "No direct connection with the outside; computes and passes information from input to output nodes"],
          ["Output layer", "Computes and transfers information from the network to the outside"],
          ["Connection weight", "Strength of the connection between nodes"],
        ],
      },
      {
        k: "table",
        rows: [
          ["Biological", "Artificial"],
          ["Dendrites (receive)", "Inputs"],
          ["Soma (process)", "Neuron / node (net input + activation)"],
          ["Axon (transmit)", "Output"],
          ["Synapse", "Weight"],
        ],
      },
      { k: "h", t: "What is machine learning? (slides 11–15)" },
      {
        k: "ul",
        items: [
          "**AI**: area of computer science that creates intelligent machines that think, work and react like humans.",
          "**Machine learning** gives computers “the ability to learn without being explicitly programmed” (**Arthur Samuel, 1959**).",
          "ML is a **subset of AI** that extracts **patterns from data**. It can find rules for optimal behaviour and adapt to changes.",
          "Born from **pattern recognition** and the idea that computers can learn from data.",
          "Examples: self-driving Google car, Amazon/Netflix recommendations, sentiment on Twitter, fraud detection.",
        ],
      },
      { k: "h", t: "Typical architecture (slides 17–18)" },
      {
        k: "ul",
        items: [
          "**Single layer network**: input layer (layer 0) → output layer (layer 1). Only one processing layer.",
          "**Multi layer network**: input layer (layer 0) → hidden layer (layer 1) → output layer (layer 2).",
          "The input layer does no processing, so it is not counted as a processing layer.",
        ],
      },
      { k: "h", t: "10 characteristics of ML (slide 20)" },
      {
        k: "table",
        rows: [
          ["Characteristic", "Meaning"],
          ["1. Data-driven", "Learns patterns from data, not hand-written rules. Data quality and quantity drive performance"],
          ["2. Learning from experience", "Improves as it sees more data (training, updating parameters)"],
          ["3. Generalization", "Predicts well on **unseen** data; otherwise it is just memorising (overfitting)"],
          ["4. Adaptability", "Adapts to new patterns, e.g. retraining when new data arrives"],
          ["5. Pattern recognition", "Finds hidden patterns: image recognition, speech, anomaly detection"],
          ["6. Automation of decision-making", "Decides without humans: spam filtering, credit scoring, recommendations"],
          ["7. Dependence on features", "Relies on input variables; feature selection/engineering matters"],
          ["8. Iterative process", "Collect → preprocess → train → evaluate → tune, repeated"],
          ["9. Performance measured empirically", "Accuracy, precision, recall, F1 (classification); MSE, RMSE (regression)"],
          ["10. Black-box model", "You see input and output, but the internal decision process is hard to interpret"],
        ],
      },
      { k: "h", t: "Criteria for a good ML system (slide 22)" },
      {
        k: "ul",
        items: [
          "Data preparation capabilities.",
          "Algorithms, basic and advanced.",
          "Automation and iterative processes.",
          "**Scalability**: handles growing data, features or users without a big drop in speed. Three kinds: **data** (growing dataset), **computational** (efficient CPU/GPU/memory use), **model** (more features or complex structures).",
          "**Ensemble modelling**: combining multiple models for a better overall prediction.",
        ],
      },
      { k: "h", t: "Types of learning (slides 26–30)" },
      {
        k: "table",
        rows: [
          ["", "Supervised", "Unsupervised", "Reinforcement"],
          ["Data", "Labelled (input + known output)", "Unlabelled (input only)", "Interaction with an environment"],
          ["Nickname", "Learning **with** a teacher", "Learning **without** a teacher", "Learning from rewards/penalties"],
          ["Goal", "Predict the correct output", "Explore the data's structure", "Improve decisions over time"],
          ["Tasks", "Classification (discrete, e.g. spam/not spam); regression (continuous, e.g. house price)", "Clustering (customer segmentation); dimensionality reduction (visualisation)", "Agent, environment, state, action, reward"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Supervised learning** (slide 27): adjust weights using a learning algorithm while the **desired output** for each training input is presented. Many iterations may be needed. Designed for **pattern classification**. Example data: the Iris data set (UCI).",
          "**Unsupervised learning** (slide 29): draws inferences from input data **without labelled responses**. The most common method is **cluster analysis**; clusters use a similarity measure such as **Euclidean** or probabilistic distance.",
          "Slide 30 shows a SOM improving from the 1st to the 5000th iteration: **QE** (quantization error) 1.80 → 0.48 and **TE** (topographic error) 0.32 → 0.1467. Lower is better.",
        ],
      },
      {
        k: "tip",
        t: "Learning in the human sense (slide 25): a **process, not a product**; a change in knowledge, beliefs, behaviours or attitudes, done **by** the learner (Ambrose et al., 2010).",
      },
    ],
  },
  {
    n: 2,
    title: "Supervised Learning (Perceptron)",
    files: ["Chapter 2_Supervised Learning (Perceptron).pptx"],
    summary: "Linear relationship and linear separability, linear regression, key ANN terms, activation functions, and the 4-step perceptron learning algorithm.",
    blocks: [
      { k: "h", t: "Linear relationship vs linear separability (slides 4–9)" },
      {
        k: "ul",
        items: [
          "**Linear relationship**: a straight-line relationship with a constant rate of change. Taxi fare: RM5 base + RM2 per km. It is about **how variables combine**.",
          "**Linear separability**: a single straight line (or plane, or hyperplane) can **perfectly separate** the classes. It is about **whether classes can be split** by a straight line.",
          "2-D needs a **line**; 3-D needs a **plane**; higher dimensions need a **hyperplane**.",
          "Linearly separable patterns **can be learned by a single-layer neural network**.",
          "Applies to **binary classification** (e.g. positive vs negative).",
          "If no straight line can separate the data (a **non-linear problem**), use a **non-linear algorithm/model**. XOR is the classic example.",
        ],
      },
      { k: "h", t: "Linear regression (slides 11–16)" },
      {
        k: "p",
        t: "**Regression** predicts a **continuous** outcome (dependent variable) from input features (independent variables). **Linear regression** is the simplest form: the relationship is a straight line. It finds the best-fitting line that **minimises the error**, usually by **least squares**.",
      },
      { k: "f", t: "y = m·x + b", note: "m = slope (rate of change), b = intercept (baseline value when x = 0)" },
      {
        k: "ex",
        title: "House price (slides 13–14)",
        lines: [
          "Data: 50 m² → RM150,000; 70 → 200,000; 100 → 280,000; 120 → 330,000.",
          "Slope m = 2,500: each extra 1 m² adds RM2,500.",
          "For 90 m², the slides' model predicts RM275,000.",
        ],
      },
      {
        k: "ul",
        items: [
          "**Gradient descent** starts with random m and b, computes the error (cost function), and adjusts the parameters step by step toward the **minimum error**.",
          "Why use it: **simple, interpretable**, a good starting point when the relationship is linear.",
          "Limitation: poor when the relationship is **non-linear** or features interact in complex ways.",
        ],
      },
      { k: "h", t: "Terms and jargon (slide 18)" },
      {
        k: "table",
        rows: [
          ["Term", "Meaning"],
          ["Activation function", "Transforms a neuron's net input into its activation (also: transfer / output function). Adds **non-linearity**"],
          ["Learning rate (α)", "Controls how much the weights change in training. Constant (standard backpropagation) or reduced over time for stability (Kohonen)"],
          ["Momentum", "Weight change = current adjustment + previous step's change. Speeds up and stabilises gradient descent"],
          ["Epoch", "**One presentation of each training pattern** (one pass through the training set)"],
          ["Binary / Bipolar", "Binary = 0 or 1. Bipolar = −1 or 1"],
          ["Architecture", "Arrangement of nodes and their connection links"],
          ["Learning algorithm", "Procedure for modifying the weights (training algorithm, learning rule)"],
          ["Bias", "Extra parameter that makes the model more flexible; shifts the output even when the input is 0"],
        ],
      },
      { k: "h", t: "Activation functions (slides 19–22)" },
      {
        k: "table",
        rows: [
          ["Function", "Output", "Formula"],
          ["Identity", "Same as input", "f(x) = x"],
          ["Binary step (step / threshold)", "0 or 1", "Y = 1 if X ≥ 0, else 0"],
          ["Bipolar step (sign)", "−1 or +1", "Y = +1 if X ≥ 0, else −1"],
          ["Step with threshold t", "1 or −1", "f(x) = 1 if x ≥ t, −1 if x < t"],
          ["Binary sigmoid (logistic)", "Between 0 and 1", "Y = 1 / (1 + e^(−X))"],
          ["Bipolar sigmoid", "Between −1 and 1", "Y = (1 − e^(−X)) / (1 + e^(−X))"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Step** and **sign** are threshold-based: X is the weighted sum, output = f(X).",
          "**Sigmoid** is continuous and differentiable (S-shaped). Smooth gradient, no jumps; output bounded 0–1. For X above 2 or below −2 the output is pushed close to 1 or 0, giving clear predictions.",
        ],
      },
      { k: "h", t: "The perceptron (slides 24–28)" },
      {
        k: "ul",
        items: [
          "Developed by **Frank Rosenblatt in 1958**. Uses a **step** activation; training continues **until no error occurs**.",
          "**Perceptron convergence theorem**: if weights exist that let the net respond correctly to all training patterns, the learning rule will find them.",
        ],
      },
      {
        k: "ex",
        title: "The 4 steps",
        lines: [
          "Step 1, Initialisation: set weights w1…wn and threshold θ to random numbers in [−0.5, 0.5]. Set a low learning rate α (e.g. 0.1).",
          "Step 2, Activation: apply inputs x1…xn and desired output Yd. Compute the actual output Y(p) = step[ Σ xi(p)·wi(p) − θ ].",
          "Step 3, Weight training: error e = Yd − Ya. If e = 0, weights stay the same. Otherwise Δwi = α · xi · e, and wi(p+1) = wi(p) + Δwi.",
          "Step 4, Iteration: go back to Step 2 with the new weights. Stop when there is **zero error for all input–output pairs**.",
        ],
      },
      { k: "f", t: "Y(p) = step[ Σ xᵢ(p)·wᵢ(p) − θ ]" },
      { k: "f", t: "e = Yd − Ya      Δwᵢ = α · xᵢ · e      wᵢ(p+1) = wᵢ(p) + Δwᵢ" },
      {
        k: "ex",
        title: "AND function, binary inputs, bipolar targets, α = 1, θ = 0.2 (slides 29–31)",
        lines: [
          "Start with w1 = w2 = b = 0. Bias input is always 1, so Δb = α · e.",
          "Pattern (1, 1), target 1: y_in = 0 + 0 + 0 = 0 and the slide takes ya = −1, so e = 1 − (−1) = 2.",
          "Δw1 = α·e·x1 = 2, Δw2 = 2, Δb = 2, so the new weights are w1 = 2, w2 = 2, b = 2.",
          "Keep presenting (1,0), (0,1), (0,0) with target −1 and updating whenever y ≠ t.",
          "Presenting all four patterns once = **1 epoch**. Repeat epochs until no weights change.",
        ],
      },
      {
        k: "tip",
        t: "Exam habit: always write e = Yd − Ya first. If e = 0, write “no weight change” and move on.",
      },
    ],
  },
  {
    n: 3,
    title: "Unsupervised Learning (KSOM)",
    files: ["Chapter 3_Unsupervised Learning (KSOM).pptx"],
    summary: "Unsupervised and competitive learning, Self-Organizing Maps, and the Kohonen SOM algorithm with a worked distance and weight-update example.",
    blocks: [
      { k: "h", t: "Unsupervised learning (slide 3)" },
      {
        k: "ul",
        items: [
          "Modifies weights **without specifying the desired output** for any input pattern (Fausett, 1990). Used for clustering, extracting principal components, curve fitting.",
          "Most common method: **cluster analysis**, for exploratory analysis of hidden patterns or groupings. Similarity is measured by **Euclidean** or probabilistic distance.",
          "Two classic examples: **clustering** (group similar patterns; groups not known in advance) and **dimensionality reduction** (reduce the number of variables; split into **feature selection** and **feature extraction**).",
        ],
      },
      { k: "h", t: "Competitive learning (slide 4)" },
      {
        k: "ul",
        items: [
          "Unsupervised learning is based on **competitive learning**: the net adjusts its weights **after the winning node is chosen**.",
          "The activated neuron is the **winner-takes-all** neuron (winning neuron/unit).",
          "Neurons are forced to organise themselves, hence **Self-Organizing Map (SOM)**.",
        ],
      },
      { k: "h", t: "Self-Organizing Map (slides 5–9)" },
      {
        k: "ul",
        items: [
          "Goal: transform an input pattern of **arbitrary dimension** into a **1-D or 2-D discrete map**, adaptively and in a **topologically ordered** way.",
          "**Feed-forward** structure with a **single computational layer** in rows and columns. Each neuron is **fully connected** to all input nodes.",
          "The SOM picks the neuron most similar to the input; that neuron **and its neighbours** adjust towards the input. Over time similar data group in nearby parts of the map.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Component", "What happens"],
          ["1. Initialization", "All weights set to **small random values**"],
          ["2. Competition", "Each neuron computes a discriminant function; the one with the **smallest** value wins"],
          ["3. Reward (cooperation)", "The winner sets a **topological neighbourhood**; neighbours are updated too"],
          ["4. Adaptation", "After some epochs, the **learning rate and radius are reduced**"],
        ],
      },
      { k: "h", t: "Kohonen SOM (slides 10–12)" },
      {
        k: "ul",
        items: [
          "Introduced by **Teuvo Kohonen in 1982** (extended in 2001 for data visualisation).",
          "Clusters and visualises **high-dimensional data in a low-dimensional space**; trained by **competitive learning**.",
          "A **single-layer 2-D grid** (lattice) of neurons. Nodes do not know their neighbours' values.",
          "**Topology is preserved**: neighbouring neurons respond to similar inputs.",
        ],
      },
      { k: "h", t: "KSOM algorithm (slide 13)" },
      {
        k: "ex",
        title: "Steps",
        lines: [
          "Step 0: initialise weights wij, the neighbourhood (radius) and learning rate.",
          "Step 1: while the stopping condition is false, do Steps 2–8.",
          "Step 2: for each input vector x, do Steps 3–5.",
          "Step 3: for each cluster unit j, compute the distance D(j).",
          "Step 4: find J where D(J) is the **minimum** (the winner).",
          "Step 5: for all units j in the neighbourhood of J, update the weights.",
          "Step 6: update the learning rate. Then reduce the radius and test the stopping condition.",
        ],
      },
      { k: "f", t: "D(j) = Σᵢ (wᵢⱼ − xᵢ)²", note: "The worked example takes the square root (Euclidean distance). Either way, the smallest wins." },
      { k: "f", t: "wᵢⱼ(new) = wᵢⱼ(old) + α · [xᵢ − wᵢⱼ(old)]" },
      { k: "f", t: "α(t+1) = 0.5 · α(t)", note: "Geometric decrease used in the training exercise, starting at α(0) = 0.6" },
      { k: "f", t: "h = α(t) · exp( −‖r_c − r_i‖² / 2σ² )", note: "Gaussian neighbourhood: r_i winning node, r_c output node, σ radius (slide 16)" },
      {
        k: "tip",
        t: "Small distance = similar, large distance = not similar. The winner is always the **smallest** D(j) (slide 15).",
      },
      {
        k: "ex",
        title: "Training exercise (slides 17–18)",
        lines: [
          "Vectors: (1,1,0,0), (0,0,0,1), (1,0,0,0), (0,0,1,1). Clusters m = 2. α(0) = 0.6, radius 0.",
          "Cluster 1 weights (0.2, 0.6, 0.5, 0.9); cluster 2 weights (0.8, 0.4, 0.7, 0.3).",
          "Input x = (1,1,0,0): d(1) = √[(0.2−1)² + (0.6−1)² + (0.5−0)² + (0.9−0)²] = √1.86 = 1.3638.",
          "d(2) = √[(0.8−1)² + (0.4−1)² + (0.7−0)² + (0.3−0)²] = √0.98 = 0.9899.",
          "d(2) is smallest, so **cluster 2 wins**. Radius 0, so only cluster 2's weights change.",
          "w12 = 0.8 + 0.6(1 − 0.8) = 0.92; w22 = 0.4 + 0.6(1 − 0.4) = 0.76; w32 = 0.7 + 0.6(0 − 0.7) = 0.28; w42 = 0.3 + 0.6(0 − 0.3) = 0.12.",
        ],
      },
      {
        k: "tip",
        t: "SOM quality (Chapter 1, slide 30): quantization error (QE) and topographic error (TE). Both should drop as training goes on.",
      },
    ],
  },
  {
    n: 4,
    title: "Associative Memory & RNNs",
    files: ["Chapter 4_Associative Memory.pptx", "Chapter 4_RNNs.pptx"],
    summary: "Pattern association, auto- vs hetero-associative memory, feedforward vs recurrent associative networks, RNNs (LSTM, GRU), the Hopfield network and BAM.",
    blocks: [
      { k: "h", t: "Pattern association (slide 4)" },
      {
        k: "ul",
        items: [
          "**Association**: a link between things. In AI, the system learns that one pattern is related to another.",
          "**Pattern**: something that repeats or has a consistent structure we can detect and predict.",
          "**Pattern association**: identifying, learning and linking relationships between patterns (words, symbols, images, sounds), based on **co-occurrence, similarity, or contextual relevance**.",
        ],
      },
      { k: "h", t: "Associative memory (slides 7–11)" },
      {
        k: "p",
        t: "A memory system that retrieves information by its **association** with other information. It is **content-addressable**: it maps a set of input patterns to a set of output patterns.",
      },
      {
        k: "table",
        rows: [
          ["", "Auto-associative", "Hetero-associative"],
          ["Maps", "A pattern **to itself**", "An input **to a different** output pattern"],
          ["Retrieves", "The stored pattern that most closely resembles the input", "A pattern different in content, and possibly in type and format"],
          ["Purpose", "Pattern completion, noise correction", "Associating different types of patterns"],
          ["Example net", "**Hopfield network**", "**BAM** (Bidirectional Associative Memory)"],
          ["Everyday example", "Blurry cat → clear cat; partly hidden face → full face", "Cat picture → “meow”; word → definition; letter → alphabet position"],
        ],
      },
      { k: "h", t: "Architectures (slide 12)" },
      {
        k: "table",
        rows: [
          ["", "Feedforward", "Recurrent (iterative)"],
          ["Flow", "One direction, input → output. No loops, no feedback", "Feedback loops; updates repeatedly until it **stabilises**"],
          ["Auto-associative", "Feedforward autoassociative: reconstructs/cleans noisy input", "Recurrent autoassociative: **Hopfield**"],
          ["Hetero-associative", "Feedforward heteroassociative: e.g. **Hebbian network**", "Recurrent heteroassociative: **BAM**"],
        ],
      },
      {
        k: "ex",
        title: "Exercise answers (slide 14)",
        lines: [
          "Messy handwritten “5” corrected to “5” → auto-associative.",
          "English sentence → Malay translation → hetero-associative.",
          "“artific…” → “artificial” (completion) → auto-associative.",
          "Email → spam / not spam → hetero-associative.",
          "Corrupted audio → clean original audio → auto-associative.",
          "Symptoms → disease label → hetero-associative.",
        ],
      },
      { k: "h", t: "Recurrent Neural Networks (RNN slides 2–8)" },
      {
        k: "ul",
        items: [
          "Built for **sequential data** (each item depends on others, e.g. time series).",
          "**Feedback loops** let it remember past information. The output of one step feeds into the next along with the current input.",
          "Defining feature: the **hidden state** (memory state) keeps essential information from earlier inputs.",
          "Weights: **U** = input → hidden, **W** = hidden → hidden, **V** = hidden → output.",
          "**Unfolding** expands the recurrence over time steps, one layer per step. It enables **backpropagation through time (BPTT)**.",
          "Weakness: good at short-term memory, but **forgets long-term dependencies** (vanishing gradient). Analogy: summarising a book page by page and forgetting early pages.",
          "Applications: next-word prediction, speech-to-text, stock prices, power consumption, cardiac arrest and readmission prediction, game moves and player behaviour.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Type", "Key idea"],
          ["LSTM", "Memory mechanism to beat the **vanishing gradient**. Three gates: **input** (add new info), **forget** (discard old info), **output** (what to output now). Handles long-term dependencies"],
          ["GRU", "Simplifies LSTM by merging input and forget gates into one **update gate**. Computationally efficient, often as good as LSTM, faster to train"],
        ],
      },
      { k: "h", t: "Hopfield network (RNN slides 9–13)" },
      {
        k: "ul",
        items: [
          "**Hopfield, 1982.** A simple assembly of perceptrons that can overcome the **XOR problem**.",
          "**Recurrent, fully interconnected**: every unit connects to every other unit (no self-loops). Signals go back and forth in a closed loop until they settle in **stable states**.",
          "**Auto-associative**: stores individual patterns, not input–output pairs. **Single layer.**",
          "Recall: compute net input, apply the output function to get X′, feed X′ back to get X″, and repeat **until the output stops changing**.",
          "With an incomplete or distorted input, it settles on the most similar stored pattern: **pattern completion**. Analogy: typing “Goog” → “Google”.",
        ],
      },
      { k: "h", t: "Bidirectional Associative Memory (RNN slides 14–20)" },
      {
        k: "ul",
        items: [
          "Developed by **Kosko (1988)**. **Hetero-associative**, **two layers** connected by directional weighted paths.",
          "Stores associations by **summing bipolar correlation matrices** (an n×m outer product per pair).",
          "Signals go back and forth between the two layers until all neurons reach **equilibrium**.",
        ],
      },
      { k: "f", t: "W = Σₘ Xₘ · Yₘᵀ", note: "Step 1, storage: sum of outer products of each bipolar pair" },
      { k: "f", t: "Yₘ = sign(Wᵀ · Xₘ)", note: "Step 2, testing: recall Y from X (and X = sign(W · Y) the other way)" },
      { k: "f", t: "Y(p) = sign[Wᵀ X(p)]   then   X(p+1) = sign[W Y(p)]", note: "Step 3, retrieval: repeat until X and Y stop changing" },
      {
        k: "table",
        rows: [
          ["", "Hopfield", "BAM"],
          ["Type", "Auto-associative", "Hetero-associative"],
          ["Connections", "Fully connected, no self-loops", "Input layer ↔ output layer"],
          ["Layers", "Single layer", "Two layers"],
          ["Function", "Pattern with itself: completion, error correction", "Two-way mapping between two sets of patterns"],
          ["Applications", "Pattern recognition, content-addressable memory, error correction in communication", "Translation/mapping (letters → numbers), associative reasoning, bi-directional ML tasks"],
        ],
      },
    ],
  },
  {
    n: 5,
    title: "Data Pre-processing",
    files: ["Chapter 5_Data Preprocessing.pptx"],
    summary: "Why real data is dirty, the five forms of preprocessing, handling missing values, smoothing by binning, aggregation, generalisation, min-max normalization and data reduction.",
    blocks: [
      { k: "h", t: "Why preprocess? (slides 2–3)" },
      {
        k: "ul",
        items: [
          "**Main goal**: make the statistical distribution of each net input and output **roughly uniform**: values spread evenly across a range.",
          "A NN will not forecast accurately with incomplete, noisy and inconsistent data. Decisions here are **critical** to performance.",
          "Real data is dirty: **incomplete** (missing values or attributes, or only aggregates), **noisy** (errors, outliers), **inconsistent** (different formats in codes or names).",
        ],
      },
      { k: "h", t: "Five forms of preprocessing (slide 4)" },
      {
        k: "table",
        rows: [
          ["Form", "What it does"],
          ["Data cleaning", "Fill in missing values, smooth noise, correct inconsistencies"],
          ["Data integration", "Merge data from multiple stores (e.g. data warehouse). Watch schema integration and redundancy"],
          ["Data transformation", "Convert into appropriate forms: smoothing, aggregation, generalization, normalization"],
          ["Data reduction", "Get a much smaller representation that keeps the data's integrity"],
          ["Data discretization", "Part of reduction: convert **continuous** data into discrete bins or intervals"],
        ],
      },
      { k: "h", t: "Handling missing values (slide 5)" },
      {
        k: "ul",
        items: [
          "1. **Ignore the tuple**: not very effective unless the tuple has several missing attributes.",
          "2. **Fill in manually**: time-consuming, may be infeasible for large data.",
          "3. **Global constant** (e.g. “Unknown”): simple but not recommended.",
          "4. **Attribute mean**.",
          "5. **Most probable value**: via regression, Bayesian inference or decision tree induction. **The popular strategy.**",
          "Methods 3–5 **bias** the data; the filled-in value may be wrong.",
        ],
      },
      {
        k: "p",
        t: "**Regression** can smooth data or predict missing values by fitting a function such as y = x + 1. An **outlier** is a point significantly different from the rest (it doesn't fit the pattern).",
      },
      { k: "h", t: "Data transformation (slides 8–11)" },
      {
        k: "ul",
        items: [
          "**Smoothing**: remove noise, by **binning, clustering or regression**.",
          "**Aggregation**: summarise, e.g. daily sales → monthly and yearly totals.",
          "**Generalization**: replace low-level data with higher-level concepts via concept hierarchies, e.g. street → city → country; age → young / middle-aged / senior.",
          "**Normalization**: scale into a small range such as −1.0 to 1.0 or 0.0 to 1.0. **Speeds up learning.**",
        ],
      },
      {
        k: "ex",
        title: "Smoothing by binning (slide 9)",
        lines: [
          "Sorted prices: 4, 8, 9, 15, 21, 21, 24, 25, 26, 28, 29, 34.",
          "Equal-depth bins: Bin 1 = 4, 8, 9, 15; Bin 2 = 21, 21, 24, 25; Bin 3 = 26, 28, 29, 34.",
          "By bin means: Bin 1 → 9, 9, 9, 9; Bin 2 → 23, 23, 23, 23; Bin 3 → 29, 29, 29, 29.",
          "By bin boundaries (each value → nearest of min/max): Bin 1 → 4, 4, 4, 15; Bin 2 → 21, 21, 25, 25; Bin 3 → 26, 26, 26, 34.",
        ],
      },
      { k: "h", t: "Min-max normalization (slide 13)" },
      { k: "f", t: "v′ = (v − min) / (max − min) × (new_max − new_min) + new_min" },
      {
        k: "ex",
        title: "Income example",
        lines: [
          "min = RM12,000, max = RM98,000, new range [0.0, 1.0].",
          "v = RM73,600: (73,600 − 12,000) / (98,000 − 12,000) × (1.0 − 0.0) + 0 = 61,600 / 86,000 = 0.716.",
          "RM12,000 → 0.000; RM30,000 → 0.209; RM98,000 → 1.000.",
        ],
      },
      { k: "h", t: "Data reduction strategies (slide 14)" },
      {
        k: "ul",
        items: [
          "**Data cube aggregation**: aggregation operations while building a data cube.",
          "**Dimension reduction**: detect and remove irrelevant, weakly relevant or redundant attributes.",
          "**Data compression**: encoding to shrink the data set.",
        ],
      },
    ],
  },
  {
    n: 6,
    title: "Image & Signal Processing",
    files: ["Chapter 6_Image & Signal Processing.pptx"],
    summary: "Digital images, image processing operations and augmentation, the stages of image processing, and classes of signals with their applications.",
    blocks: [
      { k: "h", t: "Images (slides 4–6)" },
      {
        k: "ul",
        items: [
          "**Image**: a **2-dimensional matrix of intensity** (gray or colour) values.",
          "**Digital image**: a real image represented as numbers a computer can store and handle. Examples: landscapes, posters, screenshots, barcodes, fingerprints, X-rays, satellite and radar images.",
          "**Digitization** makes a digital image an **approximation** of the real scene, not a perfect copy.",
          "**Image preprocessing**: techniques applied to raw images before ML/computer vision, to **enhance quality, remove noise and standardise** the data.",
          "Image processing alters an input image to create a new image, for display/printing, editing, enhancement and compression.",
        ],
      },
      { k: "h", t: "Operations (slides 7–12)" },
      { k: "ul", items: ["Noise removal", "Contrast adjustment", "Edge detection (e.g. Canny)", "Region detection / segmentation", "Image compression", "Image augmentation"] },
      { k: "h", t: "Image augmentation (slides 13–16)" },
      {
        k: "p",
        t: "Increases the **size of the training data** for better generalization, especially for **deep learning** and computer vision. It creates new, slightly altered images (rotate, flip, scale, brightness) without needing more real data.",
      },
      {
        k: "table",
        rows: [
          ["Technique", "What it does"],
          ["Rotation", "Rotates slightly (e.g. ±15°)"],
          ["Flipping", "Flips horizontally or vertically"],
          ["Cropping", "Randomly crops a portion"],
          ["Scaling / zooming", "Zooms in or out"],
          ["Translation", "Shifts left, right, up or down"],
          ["Brightness / contrast", "Increases or decreases them"],
          ["Noise addition", "Adds random pixel noise"],
          ["Color jittering", "Slightly changes colour, hue, saturation"],
          ["Blurring / sharpening", "Makes the image fuzzier or clearer"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Position augmentation**: scaling, cropping, flipping, **padding** (extra pixels around the borders), rotation, **affine transformation** (preserves points, straight lines and planes; covers scaling, translation, shearing, rotation).",
          "**Color augmentation**: brightness, contrast, saturation, hue.",
        ],
      },
      { k: "h", t: "Stages in image processing (slides 17–18)" },
      {
        k: "table",
        rows: [
          ["Stage", "What it does"],
          ["1. Image acquisition", "Capture with a camera/sensor; real scene → pixels"],
          ["2. Image enhancement", "Improve visibility: brightness/contrast, sharpening, noise removal"],
          ["3. Image restoration", "Recover an original from a degraded (blurry, noisy) image"],
          ["4. Morphological processing", "Enhance/filter shapes: remove small dots, fill gaps (b&w)"],
          ["5. Segmentation", "Split into regions/objects, e.g. lungs from an X-ray"],
          ["6. Representation & description", "Turn regions into data: shape, size, edges, colour"],
          ["7. Object recognition", "Label the objects: cat, car, tumour"],
          ["Optional: colour image processing", "Colour adjustment / colour-based detection (RGB)"],
          ["Optional: compression", "Smaller file with little or no quality loss"],
        ],
      },
      {
        k: "p",
        t: "Tools: OpenCV (Python), MATLAB Image Processing Toolbox. Applications: **GIS** (terrain classification, meteorology), **law enforcement** (number plate recognition, fingerprints), **HCI** (face and gesture recognition).",
      },
      { k: "h", t: "Signal processing (slides 24–32)" },
      {
        k: "ul",
        items: [
          "Used for decades; the **digital computer** and **VLSI** (very large-scale integration) brought a new, digital way of processing signals.",
          "**Natural signals**: acoustics (speech, dolphins, whales), biology (brain, heart), seismology (earthquakes, volcanoes).",
          "**Man-made signals**: audio (music), communication (radio, telephone, TV), control systems (feedback), medicine (ECG, X-ray, MRI), space technology (spacecraft velocity).",
        ],
      },
      {
        k: "table",
        rows: [
          ["Class", "Definition", "Example"],
          ["Continuous-time", "Defined at **every instant** of time", "Sound wave from a dolphin"],
          ["Discrete-time", "Defined only at **discrete instants**", "Daily closing price of a commodity; a patient's daily temperature"],
          ["Non-quantized (analog)", "Can take **any value** in a range", "Mercury thermometer: 25.1, 25.12, 25.123 °C"],
          ["Quantized (digital)", "Only a **finite number** of discrete values", "Digital thermometer: 25, 26, 27 °C; binary 0/1"],
        ],
      },
      { k: "p", t: "Applications: hearing aids, brain signal monitoring (**EEG**), blood pressure signals, audio/video compression." },
    ],
  },
  {
    n: 7,
    title: "ANN/ML Applications",
    files: ["Chapter 7_ANN application.pptx"],
    summary: "Strengths and weaknesses of ANNs, why hybrid systems are used, the four hybrid combinations, and real ML applications.",
    blocks: [
      { k: "h", t: "ANN strengths (slide 3)" },
      {
        k: "table",
        rows: [
          ["Strength", "Meaning"],
          ["Information stored on the entire network", "Not in a database as in traditional programming"],
          ["Works with incomplete knowledge", "After training, can still produce output from incomplete information"],
          ["Fault tolerance", "Corruption of one or more cells doesn't stop it producing output"],
          ["Gradual corruption", "Degrades slowly over time, not all at once"],
          ["Machine learning ability", "Learns events and decides by relating them to similar events"],
          ["Parallel processing", "Can do more than one job at the same time"],
        ],
      },
      { k: "h", t: "ANN weaknesses (slide 3)" },
      {
        k: "table",
        rows: [
          ["Weakness", "Meaning"],
          ["Hardware dependence", "Needs processors with parallel processing power"],
          ["No rule for network structure", "Structure found by **experience and trial and error**"],
          ["Difficulty showing the problem to the network", "Works only with **numbers**; problems must be translated to numeric values, and that choice affects performance"],
          ["Unknown training duration", "Training stops when error reaches some value, which doesn't guarantee optimum results"],
        ],
      },
      { k: "h", t: "Hybrid ANN (slides 4–6)" },
      { k: "p", t: "Why hybrid? To improve **accuracy, learning speed and decision quality** by combining the strengths of each system." },
      {
        k: "table",
        rows: [
          ["Hybrid", "Example", "Why it helps"],
          ["ANN + GA (genetic algorithm)", "Stock price prediction: GA finds the best weights and biases instead of random initialisation, selecting better networks over generations", "Avoids **local minima** and speeds up convergence"],
          ["ANN + Fuzzy logic", "Air conditioner: “room is slightly warm” → fuzzy value 0.6 on a “warm” scale → ANN predicts fan speed", "Fuzzy handles **imprecise input**; ANN learns from data"],
          ["ANN + Expert system", "Medical diagnosis: rule “fever and sore throat → likely flu” plus ANN learning from patient data", "Rules give structure; ANN fills gaps and learns exceptions"],
          ["ANN + Fuzzy + GA", "Traffic lights: fuzzy reads “heavy/moderate” traffic, ANN learns timing, GA optimises timing and structure", "Human-like reasoning + learning + optimisation"],
        ],
      },
      { k: "h", t: "ML applications (slide 7)" },
      {
        k: "ul",
        items: [
          "Self-driving Google car",
          "Online recommendations (Amazon, Netflix)",
          "Fraud detection",
          "Sentiment analysis: what customers say about you or your product on social media (e.g. Twitter)",
        ],
      },
    ],
  },
];
