import type { Chapter } from "../types";

// Notes condensed from the ISP565 lecture slides (Shuzlina Abdul Rahman, Sofianita Mutalib, Siti Nur Kamaliah Kamarudin).
// Several decks make up each chapter, so headings name the deck: "1b" = Topic 1b, "3.2" = Topic 3 part 2.

export const CHAPTERS: Chapter[] = [
  {
    n: 1,
    title: "Introduction to Data Mining",
    files: [
      "Topic 1a - Introduction to Data Mining",
      "Topic 1b - History, Evolution and DM Classification",
      "Topic 1c - Tasks and Techniques of DM",
      "Topic 1d - Problems and Challenges",
    ],
    summary: "Data vs knowledge, what data mining is, big data, the history and evolution of DM, the KDD process, DM tasks and techniques with applications, and the main challenges.",
    blocks: [
      { k: "h", t: "Data, knowledge and pattern recognition (1a)" },
      {
        k: "ul",
        items: [
          "**Pattern recognition**: recognising a pattern using a machine. By humans it is perceptual (emotions, feelings) and specialised (decision making); by computer it is automated and good at complex calculations; **from data** it learns from large amounts of data and extracts knowledge.",
          "**Data**: basic facts such as names, numbers or characters, in different forms (text, image).",
          "**Knowledge**: processed or organised data (information) given value to uncover relationships for deeper understanding, e.g. IF-THEN rules such as “studies(Poor) AND work(Poor) → income(None)”.",
          "The **DIKW pyramid**: data → information → knowledge → wisdom.",
        ],
      },
      { k: "h", t: "What is data mining? (1a)" },
      {
        k: "p",
        t: "**Data mining** is the extraction of **interesting** (non-trivial, implicit, previously unknown and potentially useful) patterns or knowledge from **huge amounts of data**; the exploration and analysis, by automatic or semi-automatic means, of large quantities of data to discover meaningful patterns.",
      },
      {
        k: "ul",
        items: [
          "**Alternative names**: knowledge discovery in databases (**KDD**), knowledge extraction, data/pattern analysis, data archeology, data dredging, information harvesting.",
          "**Not** data mining: a simple search or query, e.g. looking up “Shopee products”.",
          "**Why now?** Data has grown from terabytes to yottabytes, from social media, society (blogs, news) and e-commerce (Amazon, Shopee, Lazada).",
          "In short, data mining **finds relationships** in a dataset and **makes predictions**.",
        ],
      },
      { k: "h", t: "Big data and big data mining (1a)" },
      {
        k: "ul",
        items: [
          "**Big data**: a large amount of data, described by the characteristics of the data itself, the **5 V's** (volume, velocity, variety, veracity, value).",
          "**Big data mining**: data mining techniques applied to big data, e.g. discovering insights from thousands of social media posts.",
          "Malaysian examples: classifying youth emotions from Twitter; sentiment analysis of Proton car reviews on Facebook.",
        ],
      },
      { k: "h", t: "History and origin (1b)" },
      {
        k: "ul",
        items: [
          "The term “data mining” appeared around **1990** in the database community.",
          "**Gregory Piatetsky-Shapiro** coined “Knowledge Discovery in Databases” for the first KDD workshop (**KDD-1989**). Today DM and KDD are used interchangeably.",
          "Later terms: **Predictive Analytics** (about 2007) and **Data Science** (2011).",
          "DM draws on **machine learning/AI, pattern recognition, statistics and database systems**. Traditional techniques may not suit data that is large-scale, high-dimensional, heterogeneous, complex or distributed.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Evolutionary step", "Enabling technology", "Business question", "Characteristic"],
          ["Data collection (1960s)", "Computers, tapes, disks", "“Total revenue in the last five years?”", "Retrospective, static"],
          ["Data access (1980s)", "RDBMS, SQL, ODBC", "“Unit sales in New England last March?”", "Retrospective, dynamic, record level"],
          ["Data warehousing (1990s)", "OLAP, multidimensional DBs, data warehouses", "“…drill down to Boston”", "Retrospective, dynamic, multiple levels"],
          ["Data mining (today)", "Advanced algorithms, multiprocessors, massive DBs", "“What's likely to happen to Boston sales next month? Why?”", "**Prospective, proactive**"],
        ],
      },
      {
        k: "p",
        t: "**Motivation**: commercially, lots of data is collected and computers are cheaper and more powerful; scientifically, data is stored at enormous speed and DM helps automate analysis of massive datasets.",
      },
      { k: "h", t: "The KDD process (1b)" },
      { k: "f", t: "Databases → data cleaning & integration → data warehouse → selection (task-relevant data) → data mining → pattern evaluation → knowledge" },
      {
        k: "ul",
        items: [
          "Data mining is **one step** of KDD, but an essential one.",
          "The full process (1d summary): data cleaning, integration, selection, transformation, data mining, pattern evaluation, knowledge presentation.",
        ],
      },
      { k: "h", t: "Classifying DM systems (1b)" },
      {
        k: "table",
        rows: [
          ["By…", "Examples"],
          ["Kind of database", "Relational, data warehouse, transactional, advanced DB, flat files, WWW"],
          ["Technique used", "Machine learning, pattern recognition, neural network, Naïve Bayes, k-NN, rough set, statistics"],
          ["Application", "Finance, marketing, medical, stock, telecommunication"],
          ["Kind of knowledge", "Classification, association, clustering, prediction"],
        ],
      },
      { k: "h", t: "Tasks and techniques (1b–1c)" },
      {
        k: "table",
        rows: [
          ["Tasks", "Techniques"],
          ["Classification, clustering, association rules, prediction (regression), sequential analysis, deviation analysis, similarity analysis, trend analysis", "Decision trees, k-means, association rule (Apriori), neural networks, Naïve Bayes, k-nearest neighbour, statistical methods"],
        ],
      },
      {
        k: "table",
        rows: [
          ["Task", "What it does", "Technique", "Applications"],
          ["**Classification**", "Learn a model for the class attribute from the other attributes; assign unseen records a class. Training set builds the model, test set validates it", "Decision trees", "Direct marketing (buy / don't buy); customer churn (loyal / disloyal)"],
          ["**Clustering**", "Group points so those in a cluster are more similar to each other than to other clusters. **Unsupervised**; intra-cluster distance minimised, inter-cluster maximised", "k-means", "Market segmentation; document clustering (search engines, email)"],
          ["**Association rules**", "Produce dependency rules that predict an item from the occurrence of other items, e.g. {Diaper, Milk} → {Root beer}", "Apriori", "Marketing and sales promotion; supermarket shelf management"],
          ["**Regression**", "Predict a **continuous** value from other variables, with a linear or nonlinear model", "Statistics, ML", "Sales from ad spending; wind velocity; stock indices"],
          ["**Deviation analysis**", "Find the most significant changes from normal values; deviations are often infrequent", "Outlier detection", "Credit card fraud; network intrusion; profiteering"],
        ],
      },
      {
        k: "ul",
        items: [
          "Market analysis uses: **customer requirement analysis**, **customer profiling** (clustering/classifying customers by purchases), **summary information**.",
          "Other applications: risk analysis, fraud detection, text and web mining, stream data mining, DNA and bio-data analysis.",
          "Retail analytics example: a Malaysian café used WiFi-based CRM (Tapway) to collect customer behaviour data for targeted promotions.",
        ],
      },
      { k: "h", t: "Problems and challenges (1d)" },
      {
        k: "ul",
        items: [
          "Efficiency and **scalability** of DM algorithms; parallel, distributed, stream and incremental mining.",
          "Handling **high dimensionality**; handling **noise, uncertainty and incompleteness**.",
          "Incorporating constraints and expert/background knowledge; pattern evaluation and knowledge integration.",
          "Mining diverse and **heterogeneous** kinds of data.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Performance issue (comparing DM models)", "Meaning"],
          ["1. Cost of the learning set", "Number of training examples needed; cost of assuring good accuracy"],
          ["2. Time and memory", "Time to learn, to evaluate, and to reach a given accuracy"],
          ["3. Predictive availability", "Predicting correctly on unseen data; generating rules"],
          ["4. Robustness", "Coping with errors, noise and outliers"],
          ["5. Scalability", "Coping with big data"],
          ["6. Interpretability", "Transparency and explanation"],
        ],
      },
    ],
  },
  {
    n: 2,
    title: "Data Understanding",
    files: ["Topic 2a - Data Understanding", "Topic 2b - Attribute Types", "Topic 2c - Basic Statistic", "Topic 2d - Data Visualisation"],
    summary: "Types of data sets, data objects and attribute types, central tendency and dispersion, boxplots and histograms, and the main families of data visualisation.",
    blocks: [
      { k: "h", t: "Types of data sets (2a)" },
      {
        k: "table",
        rows: [
          ["Type", "Examples"],
          ["1. Record", "**Relational** data (table of records); **data matrix** (m rows × n numeric columns); **document** data (each document a term vector); **transaction** data (each record a set of items)"],
          ["2. Graph", "Generic graphs, social network analysis (nodes and edges)"],
          ["3. Ordered", "Sequences of items/events, genomic sequence data"],
          ["4. Spatial and image", "Maps (e.g. Selangor), cancer cell images; spatio-temporal data"],
        ],
      },
      { k: "p", t: "Public dataset sources: UC Irvine ML Repository, University of Edinburgh datasets, Google Public Data, Kent Ridge Bio-medical, FIMI repository, bioinformatics datasets." },
      { k: "h", t: "Data objects and attributes (2b)" },
      {
        k: "ul",
        items: [
          "A data set is a collection of **data objects** and their **attributes**.",
          "A **data object** represents an entity; also called record, point, case, sample, entity or instance. **Database rows = data objects.**",
          "An **attribute** is a property or characteristic of an object; also called variable, field, characteristic or feature. **Columns = attributes.**",
          "**Qualitative** attributes describe (not measurable, subjective); **quantitative** attributes deal with numbers (measurable, objective).",
        ],
      },
      {
        k: "table",
        rows: [
          ["Type", "Meaning", "Examples"],
          ["Nominal", "Names of things; no order", "States, marital status, occupation, zip codes, ID numbers, eye colour"],
          ["Binary, symmetric", "Two states, **both equally important**", "Gender"],
          ["Binary, asymmetric", "Two states, **not equally important**", "Medical test (positive / negative)"],
          ["Ordinal", "Values have a **meaningful order or ranking**", "Grades (A+, A, B…), size (large, medium, small), {good, better, best}"],
          ["Interval", "Differences are meaningful (a unit exists) but no true zero", "Calendar dates, temperature in °C or °F"],
          ["Ratio", "Differences **and ratios** are meaningful (true zero)", "Temperature in Kelvin, money, counts, age, mass, length"],
        ],
      },
      {
        k: "table",
        rows: [
          ["Attribute", "Properties", "Typical operations", "Allowed transformation"],
          ["Nominal", "Distinctness (=, ≠)", "Mode, entropy, χ² test", "Any permutation of values"],
          ["Ordinal", "+ order (<, >)", "Median, percentiles, rank correlation", "Order-preserving (monotonic) change"],
          ["Interval", "+ addition (+, −)", "Mean, standard deviation, Pearson's correlation, t and F tests", "new = a × old + b"],
          ["Ratio", "+ multiplication (×, ÷), all 4", "Geometric mean, harmonic mean, percent variation", "new = a × old"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Discrete** attribute: finite or countably infinite values (zip codes, counts, words in documents); usually integers. **Binary attributes are a special case of discrete.**",
          "**Continuous** attribute: real-number values (temperature, height, weight); usually floating-point.",
        ],
      },
      { k: "h", t: "Central tendency (2c)" },
      {
        k: "ul",
        items: [
          "**Mean**: the average (sample mean x̄ with n values; population mean μ with N). Variants: **weighted** arithmetic mean; **trimmed mean** (chops extreme values).",
          "**Median**: a holistic measure; the middle value (odd count) or the average of the middle two (even count).",
          "**Mode**: the most frequent value. Data can be unimodal, bimodal or trimodal.",
          "Empirical rule for moderately skewed unimodal data: mean − mode ≈ 3 × (mean − median).",
          "**Symmetric** data: mean = median = mode. **Positively skewed**: mode < median < mean. **Negatively skewed**: mean < median < mode.",
        ],
      },
      { k: "h", t: "Dispersion (2c)" },
      {
        k: "ul",
        items: [
          "**Quartiles**: Q1 = 25th percentile, Q3 = 75th percentile. **Inter-quartile range** IQR = Q3 − Q1.",
          "**Five-number summary**: min, Q1, median, Q3, max.",
          "**Outlier**: usually a value more than **1.5 × IQR** above Q3 or below Q1.",
          "**Variance** and **standard deviation** (s for a sample, σ for a population); standard deviation is the square root of variance.",
          "**Normal curve**: μ ± σ holds about **68%**, μ ± 2σ about **95%**, μ ± 3σ about **99.7%** of the data.",
        ],
      },
      { k: "h", t: "Graphic displays (2c)" },
      {
        k: "table",
        rows: [
          ["Display", "What it shows"],
          ["Boxplot", "Five-number summary: box from Q1 to Q3 (height = IQR), median line inside, whiskers to min and max, outliers plotted individually"],
          ["Histogram", "Frequencies as adjacent bars over non-overlapping intervals. The **area** (not height) of a bar denotes the value, unlike a bar chart. Can reveal different distributions that share the same boxplot"],
          ["Quantile-quantile (Q-Q) plot", "Quantiles of one distribution against another, to see a shift (e.g. unit prices at Branch 1 vs Branch 2)"],
          ["Scatter plot", "Bivariate data as points; shows clusters, outliers and correlation. Lower-left to upper-right = **positive** correlation; upper-left to lower-right = **negative**"],
        ],
      },
      { k: "h", t: "Data visualisation (2d)" },
      {
        k: "p",
        t: "**Why?** Gain insight by mapping data onto graphical primitives; give a qualitative overview of large data; find patterns, trends, structure, irregularities and relationships; find regions and parameters for further analysis; give visual proof of computer representations.",
      },
      {
        k: "table",
        rows: [
          ["Family", "Idea", "Methods"],
          ["Pixel-oriented", "For m dimensions, make m windows; each record's values map to pixels whose **colour** reflects the value", "e.g. income, credit limit, transaction volume, age windows"],
          ["Geometric projection", "Geometric transformations and projections of the data", "Direct visualisation, **scatterplot matrices**, landscapes, projection pursuit, prosection views, hyperslice, **parallel coordinates**"],
          ["Icon-based", "Data values become **features of icons**", "**Chernoff faces**, **stick figures**, shape coding, colour icons, tile bars"],
          ["Hierarchical", "Hierarchical partitioning into subspaces", "Dimensional stacking, worlds-within-worlds, **tree-map**, cone trees, InfoCube"],
          ["Complex data and relations", "Non-numerical data such as text and social networks", "**Tag cloud** (importance by font size/colour), Newsmap"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Parallel coordinates**: n equidistant parallel axes, one per attribute, scaled to [min, max]; each data item is a polygonal line crossing every axis.",
          "**Chernoff faces**: variables mapped to facial features (eyebrow slant, eye size, nose length…).",
          "**Stick figures**: two attributes on the axes, the rest mapped to the angle or length of limbs; look for texture patterns (e.g. census data).",
          "**Dimensional stacking**: n-D space split into stacked 2-D subspaces; important attributes on the outer levels; hard beyond nine dimensions.",
          "**Worlds-within-worlds**: the function and two most important parameters in the innermost world, others fixed (N-vision, Auto Visual).",
          "**Tree-map**: screen-filling, alternately partitions x and y by attribute values (e.g. a file system).",
          "**InfoCube**: nested semi-transparent 3-D cubes. **Cone trees**: 3-D, works for up to about a thousand nodes.",
        ],
      },
    ],
  },
  {
    n: 3,
    title: "Data Preprocessing",
    files: [
      "Topic 3a - Overview of Data Preprocessing",
      "Topic 3 part 2 - Data Cleaning & Discretization",
      "Topic 3 part 3 - Data Integration",
      "Topic 3 part 4 - Data Transformation",
      "Topic 3 part 5 - Data Reduction",
      "Topic 3 part 6 - Data Reduction II",
    ],
    summary: "Data quality, the four preprocessing techniques, missing and noisy data, binning and histograms, discretization and concept hierarchies, integration and correlation, normalization, and data reduction strategies.",
    blocks: [
      { k: "h", t: "Why preprocess? (3a)" },
      {
        k: "ul",
        items: [
          "Real-world data is **incomplete** (missing values or attributes, or only aggregates), **noisy** (errors, outliers, e.g. Salary = “−10”) and **inconsistent** (discrepancies, e.g. Age = 42 but Birthday = 03/07/1997; ratings changed from 1,2,3 to A,B,C).",
          "**Data quality** is multidimensional: accuracy, completeness, consistency, timeliness, believability, interpretability.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Technique", "Definition"],
          ["Data cleaning", "Fix or remove incorrect, corrupted, badly formatted, duplicate or incomplete data: fill missing values, smooth noise, identify outliers, correct inconsistencies"],
          ["Data integration", "Combine data from multiple sources into a coherent store"],
          ["Data transformation", "Convert data into the format needed for mining, e.g. normalize to 0.0–1.0"],
          ["Data reduction", "A reduced representation of the data with minimal loss"],
        ],
      },
      { k: "h", t: "Missing data (3.2)" },
      {
        k: "ul",
        items: [
          "Causes: equipment malfunction; deleted because inconsistent; not entered due to misunderstanding; not considered important at entry; history or changes not registered.",
          "**Ignore the tuple**: usually when the **class label** is missing; not effective when the % missing per attribute varies a lot.",
          "**Fill in manually**: tedious, maybe infeasible.",
          "**Fill in automatically** with: a global constant (“unknown”, effectively a new class); the attribute mean; the attribute mean **for samples of the same class** (smarter); or the **most probable value** (inference-based, e.g. Bayesian formula or decision tree).",
        ],
      },
      { k: "h", t: "Noisy data (3.2)" },
      {
        k: "p",
        t: "**Noise** is random error or variance in a measured variable. Smooth it out with **binning**, **regression** or **cluster analysis** (the same methods are used in data reduction).",
      },
      {
        k: "table",
        rows: [
          ["Partitioning", "How", "Pros / cons"],
          ["Equal-width (distance)", "N intervals of equal size: W = (B − A)/N", "Most straightforward, but outliers may dominate and skewed data isn't handled well"],
          ["Equal-depth (frequency)", "N intervals, each with about the same number of samples", "Good data scaling; categorical attributes can be tricky"],
        ],
      },
      {
        k: "ex",
        title: "Smoothing by binning (3.2, slide 10)",
        lines: [
          "Sorted prices: 4, 8, 9, 15, 21, 21, 24, 25, 26, 28, 29, 34 → equal-frequency bins: [4, 8, 9, 15], [21, 21, 24, 25], [26, 28, 29, 34].",
          "By bin means: 9, 9, 9, 9 | 23, 23, 23, 23 | 29, 29, 29, 29.",
          "By bin boundaries (each value → closest of min/max): 4, 4, 4, 15 | 21, 21, 25, 25 | 26, 26, 26, 34.",
          "Smoothing by bin median is also possible.",
        ],
      },
      {
        k: "ul",
        items: [
          "**Histograms** (3.2, slides 11–12): for 24 values 1–9, an **equal-width** 3-bucket histogram uses [1,3], [4,6], [7,9]; an **equal-frequency** one uses [1,2], [3,5], [6,9] so each bucket holds about the same count.",
          "**Clustering**: similar values form clusters; points outside clusters are **outliers**.",
          "**Regression**: fit the data to a function. **Linear regression** finds the best line Y = α + βX (least squares); **multiple regression** Y = b0 + b1X1 + b2X2; **log-linear models** approximate discrete multidimensional probability distributions.",
          "**Inconsistent data** can be corrected manually with external references (paper trace); it comes from data entry errors or integration (same attribute, different names).",
        ],
      },
      { k: "h", t: "Discretization and concept hierarchies (3.2)" },
      {
        k: "ul",
        items: [
          "**Discretization** reduces the number of values of a continuous attribute by dividing its range into **intervals**; interval labels replace the values.",
          "**Supervised** discretization uses class information; **unsupervised** doesn't.",
          "**Concept hierarchy**: replace low-level concepts (numeric age) with higher-level ones (young, middle-aged, senior). Useful for mining at multiple levels of abstraction.",
          "Numeric data: binning, histogram analysis, cluster analysis, entropy-based discretization, natural partitioning.",
          "Nominal data: order attributes at schema level (street < city < state < country); group values explicitly ({Urbana, Champaign, Chicago} < Illinois); or generate automatically by the **number of distinct values**: the attribute with the **most** distinct values goes at the **lowest** level (street 674,339 → city 3,567 → province/state 365 → country 15).",
        ],
      },
      { k: "h", t: "Data integration (3.3)" },
      {
        k: "ul",
        items: [
          "Combines multiple databases, data cubes or flat files into a coherent store such as a **data warehouse**.",
          "Issues: **schema integration** (the **entity identification problem**, e.g. A.cust-id ≡ B.cust-#), **redundancy**, and **data value conflicts** (different representations or scales, e.g. metric vs British units).",
          "Redundancy arises from **object identification** (same attribute, different names) and **derivable data** (e.g. annual revenue). Detect it with **correlation and covariance analysis**.",
          "**Nominal** data: χ² (chi-square) test. **Numeric** data: correlation coefficient and covariance.",
          "r > 0: positively correlated (higher = stronger); r = 0: independent; r < 0: negatively correlated. Scatter plots run from −1 to 1.",
        ],
      },
      { k: "h", t: "Data transformation (3.4)" },
      {
        k: "table",
        rows: [
          ["Method", "Meaning"],
          ["Smoothing", "Remove noise"],
          ["Aggregation", "Summarise, build data cubes"],
          ["Generalization", "Concept hierarchy climbing"],
          ["Normalization", "Scale into a small, specified range"],
          ["Attribute/feature construction", "Build new attributes from given ones (e.g. feature extraction from image data)"],
        ],
      },
      { k: "f", t: "min-max: v′ = (v − min)/(max − min) × (new_max − new_min) + new_min", note: "$73,600 with range $12,000–$98,000 → 0.716" },
      { k: "f", t: "z-score: v′ = (v − μ)/σ", note: "μ = 54,000, σ = 16,000: $73,600 → 1.225" },
      { k: "f", t: "decimal scaling: v′ = v / 10^j, where j is the smallest integer with max(|v′|) < 1", note: "Range −986 to 917 → divide by 1,000; 900 → 0.9" },
      { k: "h", t: "Data reduction (3.5–3.6)" },
      {
        k: "p",
        t: "**Goal**: a representation much smaller in volume that keeps the integrity of the original, so mining is more efficient yet gives the same results. Strategies: **data cube aggregation**, **attribute subset selection**, **dimensionality reduction / data compression**, **numerosity reduction**, **discretization and concept hierarchy generation**.",
      },
      {
        k: "ul",
        items: [
          "**Data cube aggregation**: e.g. quarterly sales aggregated to annual sales; use the smallest representation enough for the task.",
          "**Attribute subset selection (FSS)**: find a minimum set of attributes whose class distribution is close to the original. Methods: stepwise **forward selection**, stepwise **backward elimination** (start with all, remove the worst each step), a combination of both, **decision tree induction**, and **reducts** from rough set theory.",
          "**Redundant** attributes duplicate information in others (purchase price vs sales tax paid). **Irrelevant** attributes carry no useful information (student ID for predicting GPA).",
          "**Data compression**: **lossless** if the original can be reconstructed exactly, **lossy** if only an approximation. Methods: **wavelet transforms** (linear signal processing, keeps relative distance at different resolutions; used for image compression) and **PCA** (projects data onto a smaller space capturing the most variation; unlike FSS it **creates new combined attributes**).",
          "**Numerosity reduction**: smaller forms of representation. **Parametric**: fit a model, store only its parameters (regression, log-linear). **Non-parametric**: histograms, clustering (store cluster representations), sampling.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Sampling", "How"],
          ["Simple random sampling (SRS)", "Equal probability of picking any item; may perform poorly with skewed data"],
          ["Without replacement (SRSWOR)", "Each picked item is removed from the population"],
          ["With replacement (SRSWR)", "Picked items stay, so the same object can be picked more than once"],
          ["Stratified sampling", "Split into partitions (strata), sample from each; keeps class percentages; used with **skewed** data"],
          ["Cluster sampling", "Group the data into clusters and sample whole clusters"],
        ],
      },
    ],
  },
  {
    n: 4,
    title: "Classification & Decision Trees",
    files: ["Topic 4a - Introduction to Decision Tree", "Topic 4c - Decision Tree: Info Gain", "Topic 4 - Decision Tree: Classification part 2"],
    summary: "Classification as a two-step process, supervised vs unsupervised algorithms, decision tree structure and induction (Hunt's algorithm, ID3), splitting, information gain and rule extraction.",
    blocks: [
      { k: "h", t: "Classification concepts (4a, 4 part 2)" },
      {
        k: "ul",
        items: [
          "A **two-step process**: a **learning step** builds the model (classifier), then a **classification step** uses it to predict class labels.",
          "**Model construction**: each tuple belongs to a predefined class (the class label attribute); the **training set** builds the model as rules, a decision tree or a formula.",
          "**Model usage**: estimate accuracy on a **test set** (independent of the training set, otherwise **overfitting**), then classify new data whose labels are unknown.",
          "**Accuracy** = correctly classified test samples / total test samples.",
          "Example tasks: tumour cells benign or malignant; card transactions legitimate or fraudulent; protein structures; news categories.",
          "Methods in the course: decision tree induction, Bayes classification, neural networks, k-NN, rule-based classification.",
        ],
      },
      {
        k: "table",
        rows: [
          ["", "Supervised", "Unsupervised"],
          ["Labels", "Training data comes with class labels", "Class labels are unknown"],
          ["Task", "**Classification**: new data classified from the training set", "**Clustering**: establish whether classes or clusters exist"],
          ["Continuous target", "Regression (linear, polynomial), decision trees, random forest", "Clustering: k-means, DIANA"],
          ["Categorical target", "Classification: decision trees, k-NN, logistic regression, Naïve Bayes, SVM", "Association: Apriori, FP-Growth; hidden Markov model"],
        ],
      },
      { k: "h", t: "Decision trees (4c)" },
      {
        k: "ul",
        items: [
          "**J. Ross Quinlan** developed **ID3** (Iterative Dichotomiser) in the late 70s / early 80s, later expanded to **C4.5** and **CART**.",
          "A **flowchart-like tree**: each **internal node** tests an attribute, each **branch** is an outcome of the test, and each **leaf** holds a class label. The topmost node is the **root**.",
          "More than one tree can fit the same data (e.g. splitting on Refund first or Marital Status first).",
        ],
      },
      {
        k: "ex",
        title: "Basic induction algorithm (greedy)",
        lines: [
          "Build the tree **top-down, recursively, divide-and-conquer**. Start with all training examples at the root.",
          "Attributes are categorical (continuous ones are discretized in advance).",
          "Partition the examples recursively on attributes chosen by a heuristic or statistical measure (e.g. **information gain**).",
          "Stop when all samples at a node belong to the same class, no attributes are left (use **majority voting** for the leaf), or no samples are left.",
        ],
      },
      {
        k: "ul",
        items: [
          "**Hunt's algorithm** (Hunt et al., 1966) is the basis of ID3, C4.5 and CART. If the records at node t (Dt) all share class yt, t is a leaf labelled yt; if Dt is empty, t is a leaf with the default class; otherwise split with an attribute test and recurse.",
          "**Design issues**: how to specify the test condition, how to find the best split, and when to stop splitting.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Attribute type", "Splitting"],
          ["Nominal", "**Multi-way** (one partition per value) or **binary** (two subsets, e.g. {Family, Luxury} vs {Sports})"],
          ["Ordinal", "Multi-way or binary, but binary groups must **keep the order**: {Small, Medium} vs {Large} is fine, {Small, Large} vs {Medium} is not"],
          ["Continuous", "Discretize to an ordinal attribute (static once, or dynamic by equal-interval/equal-frequency bucketing or clustering), or a binary decision A < v vs A ≥ v (more compute-intensive)"],
        ],
      },
      { k: "h", t: "Choosing the best split: information gain (4c)" },
      {
        k: "ul",
        items: [
          "A node is **pure (homogeneous)** if it holds only one class; otherwise **impure (heterogeneous)**.",
          "Compare the parent's impurity before splitting with the children's weighted impurity after. **The larger the difference (gain), the better the split.**",
          "ID3/C4.5 pick the attribute with the **highest information gain**.",
        ],
      },
      { k: "f", t: "Info(D) = −Σ pᵢ log₂(pᵢ)", note: "Entropy: expected information to classify a tuple in D" },
      { k: "f", t: "Info_A(D) = Σ |Dⱼ|/|D| × Info(Dⱼ)", note: "Information still needed after splitting on A into v partitions" },
      { k: "f", t: "Gain(A) = Info(D) − Info_A(D)" },
      {
        k: "ex",
        title: "buys_computer example (4c, slides 15–18)",
        lines: [
          "14 tuples: 9 yes, 5 no. Info(D) ≈ 0.940.",
          "age = youth has 5 samples (2 yes, 3 no); Info_age(D) ≈ 0.694, so Gain(age) ≈ 0.246.",
          "Gain(income) ≈ 0.029, Gain(student) ≈ 0.151, Gain(credit_rating) ≈ 0.048.",
          "**age** has the highest gain, so it becomes the root. ID3 in Weka gives: youth → student? (no → no, yes → yes); middle → yes; senior → credit_rating? (fair → yes, excellent → no).",
        ],
      },
      {
        k: "table",
        rows: [
          ["Measure", "Bias"],
          ["Information gain", "Biased towards **multivalued** attributes"],
          ["Gain ratio", "Prefers **unbalanced** splits where one partition is much smaller"],
          ["Gini index", "Biased to multivalued attributes; struggles when the number of classes is large; favours equal-sized, pure partitions"],
        ],
      },
      { k: "h", t: "Rule extraction (4c, slide 19)" },
      {
        k: "ul",
        items: [
          "**One rule per path** from the root to a leaf.",
          "Each attribute-value pair along the path forms a **conjunction** (AND); the **leaf** holds the class prediction.",
          "Rules are **mutually exclusive and exhaustive**, and easier to understand than a large tree.",
          "From the tree above: IF age = youth AND student = no THEN buys_computer = no; IF age = middle THEN yes; IF age = senior AND credit_rating = excellent THEN no.",
        ],
      },
      {
        k: "p",
        t: "**Applying the model** (4 part 2, slide 11): start at the root and follow the branches matching the test record, e.g. Refund = No, Marital Status = Married → assign Cheat = “No”.",
      },
    ],
  },
  {
    n: 5,
    title: "Model Evaluation",
    files: [
      "Topic 5a - Introduction to Evaluation Method for Classification",
      "Topic 5 part 2 - Model Evaluation Metrics",
      "Topic 5 part 3 - Evaluating Classifiers' Accuracy",
      "Topic 5 part 4 - Model Selection Issues",
    ],
    summary: "Generalization, overfitting and underfitting, the confusion matrix and its metrics, holdout and cross-validation, ROC curves, ensemble methods, and model selection issues.",
    blocks: [
      { k: "h", t: "Key concepts (5a)" },
      {
        k: "ul",
        items: [
          "**Generalization**: the model's ability to give sensible outputs for inputs it has never seen.",
          "**Overfitting**: cost on training data is very small but generalization is unreliable; the model learned **too much** from the training set.",
          "**Underfitting**: the model has **not learned enough**, giving low generalization and unreliable predictions.",
          "The ideal model neither underfits nor overfits (appropriate fitting).",
          "Assess accuracy on a **test set**, not the training set. The best model is chosen by comparing several models on the test set.",
        ],
      },
      { k: "h", t: "Confusion matrix (5.2)" },
      {
        k: "table",
        rows: [
          ["Actual \\ Predicted", "C1 (positive)", "¬C1 (negative)"],
          ["C1", "True Positive (TP)", "False Negative (FN)"],
          ["¬C1", "False Positive (FP)", "True Negative (TN)"],
        ],
      },
      { k: "p", t: "TP and TN are what the classifier gets **right**; FP and FN are what it gets **wrong**. For m classes, entry CMᵢ,ⱼ is the number of tuples of class i labelled as class j." },
      {
        k: "table",
        rows: [
          ["Metric", "Formula", "Meaning"],
          ["Accuracy (recognition rate)", "(TP + TN) / All", "% of test tuples correctly classified"],
          ["Error rate", "1 − accuracy = (FP + FN) / All", "% misclassified"],
          ["Sensitivity", "TP / P", "**True positive** recognition rate"],
          ["Specificity", "TN / N", "**True negative** recognition rate"],
          ["Precision", "TP / (TP + FP)", "**Exactness**: of tuples labelled positive, how many really are"],
          ["Recall", "TP / (TP + FN)", "**Completeness**: of positive tuples, how many were labelled positive"],
          ["F measure (F1)", "2 × precision × recall / (precision + recall)", "**Harmonic mean** of precision and recall"],
          ["Fβ", "(1 + β²) × P × R / (β² × P + R)", "Weighted: β times as much weight on recall as on precision"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Class imbalance problem**: one class is rare (fraud, medical data), so most tuples are negative. Accuracy can look high while the positive class is poorly recognised, so use **sensitivity and specificity**.",
          "Precision and recall have an **inverse relationship**; a perfect score for each is 1.0.",
        ],
      },
      {
        k: "ex",
        title: "Cancer example (5.2, slide 11)",
        lines: [
          "TP = 90, FN = 210, FP = 140, TN = 9,560 (P = 300, N = 9,700).",
          "Sensitivity = recall = 90/300 = 30%; specificity = 9,560/9,700 = 98.56%; precision = 90/230 = 39.13%.",
          "Accuracy is above 90%, yet the model is poor at finding the positive (cancer) class and good at the negative class.",
        ],
      },
      { k: "h", t: "Estimating accuracy (5.3)" },
      {
        k: "table",
        rows: [
          ["Method", "How", "Notes"],
          ["Holdout", "Randomly split into independent training (e.g. 2/3) and test (1/3) sets", "Simple, but needs a **large** dataset"],
          ["Random subsampling", "Repeat holdout k times; accuracy = average", "A variation of holdout"],
          ["k-fold cross-validation", "Split into k equal, mutually exclusive folds; in iteration i, fold Dᵢ is the test set and the rest train", "**k = 10** is most popular; trains on multiple splits, so better indication of performance on unseen data"],
          ["Leave-one-out (LOOCV)", "k = number of tuples; one sample left out for testing each time", "For **small** datasets"],
          ["Stratified cross-validation", "Folds keep about the same class distribution as the full data", "**Recommended** for accuracy estimation"],
        ],
      },
      { k: "h", t: "ROC curves (5.3)" },
      {
        k: "ul",
        items: [
          "**Receiver Operating Characteristic** curves are a visual tool for **comparing two classification models**; they come from signal detection theory for **radar** in World War II.",
          "Show the trade-off between **true positive rate** (vertical axis) and **false positive rate** (horizontal axis).",
          "Rank test tuples in decreasing likelihood of being positive.",
          "**Area under the curve (AUC)** measures accuracy: a perfect model has AUC **1.0**; the closer to the diagonal (AUC 0.5), the less accurate.",
        ],
      },
      { k: "h", t: "Ensemble methods (5.3)" },
      {
        k: "p",
        t: "Combine a series of k learned models M1…Mk into an improved model M* to **increase accuracy**. An ensemble of trees gives a more flexible decision boundary than a single tree.",
      },
      {
        k: "table",
        rows: [
          ["Method", "Idea"],
          ["Bagging", "**Averaging** the prediction over a collection of classifiers. Often much more accurate than one classifier, more robust to noise and overfitting, because it **reduces variance**"],
          ["Boosting", "**Weighted vote**. Training tuples get weights; after Mᵢ is learned, weights are updated so Mᵢ₊₁ **pays more attention to the tuples Mᵢ misclassified**. Each classifier's vote is weighted by its accuracy"],
          ["Random forest", "A “forest” of decision trees, each split on a **random selection of attributes**; the class with the **most votes** wins. Built with bagging plus random attribute selection; many uncorrelated trees outperform any single one"],
        ],
      },
      { k: "h", t: "Model selection issues (5.4)" },
      {
        k: "table",
        rows: [
          ["Issue", "Meaning"],
          ["Accuracy", "Percentage correct / error rate in predicting the class"],
          ["Speed", "Time to build the model (training) and to use it (prediction); computational cost"],
          ["Robustness", "Correct predictions despite **noise or missing values**"],
          ["Scalability", "Building the classifier efficiently from **large amounts of data**"],
          ["Interpretability", "Understanding and insight the model gives; **subjective**, harder to assess (e.g. tree size, rule compactness)"],
        ],
      },
      {
        k: "tip",
        t: "No single classification method is superior for all data sets. Accuracy, training time, robustness, scalability and interpretability involve **trade-offs**. Significance tests and ROC curves help model selection.",
      },
    ],
  },
  {
    n: 6,
    title: "Clustering",
    files: [
      "Data Mining - Clustering (intro)",
      "Topic 6b - Similarity",
      "Topic 6c - k-means Algorithm",
      "Clustering: Hierarchical 1, 2 (MIN) and 3 (MAX)",
    ],
    summary: "What cluster analysis is and isn't, good clustering, similarity and dissimilarity for nominal, binary, numeric, ordinal and text data, k-means, and hierarchical clustering with single and complete link.",
    blocks: [
      { k: "h", t: "Cluster analysis (intro)" },
      {
        k: "ul",
        items: [
          "Find groups where objects in a group are **similar** to each other and **different** from objects in other groups: **intra-cluster distances minimised, inter-cluster distances maximised**.",
          "**Unsupervised learning**: no predefined classes, **no class label**.",
          "Uses: a stand-alone tool for insight into data distribution, or a **preprocessing step** for regression, PCA, classification and association; reducing large data sets; compressing images (vector quantization).",
          "**Not** cluster analysis: supervised classification (has labels), simple segmentation (e.g. students by surname), results of a query (external specification), graph partitioning.",
          "Applications: biology (taxonomy), information retrieval (document clustering), land use, **marketing** (customer groups), city planning, earthquake studies, climate, economics.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Type", "Meaning"],
          ["Partitional", "Divide objects into **non-overlapping** subsets; each object is in **exactly one** cluster"],
          ["Hierarchical", "A set of **nested** clusters organised as a hierarchical tree"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Good clustering**: **high intra-class similarity** (cohesive) and **low inter-class similarity** (distinctive). Quality depends on the similarity measure, the implementation, and its ability to find hidden patterns.",
          "**Requirements**: scalability, different attribute types, clusters of **arbitrary shape**, minimal domain knowledge for parameters (e.g. number of clusters), noisy data, incremental clustering and insensitivity to input order, high dimensionality, constraint-based clustering, interpretability and usability.",
          "Clustering is **descriptive analytics** (what happened), as opposed to predictive analytics (future probabilities and trends).",
        ],
      },
      { k: "h", t: "Similarity and dissimilarity (6b)" },
      {
        k: "ul",
        items: [
          "**Similarity**: how alike two objects are; **higher** when more alike; often in [0, 1].",
          "**Dissimilarity** (e.g. distance): how different; **lower** when more alike; minimum often 0, upper limit varies.",
          "**Proximity** refers to either. Deciding what is “similar enough” is often subjective.",
          "**Data matrix**: n objects × p attributes; **two modes** (rows and columns).",
          "**Dissimilarity matrix**: n × n, stores d(i, j) for all pairs; **triangular**, **single mode**.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Data type", "Measure"],
          ["Nominal", "Simple matching: d(i, j) = (p − m)/p, where m = matches and p = number of attributes. Or one binary attribute per state"],
          ["Symmetric binary", "d(i, j) = (r + s)/(q + r + s + t), e.g. gender"],
          ["Asymmetric binary", "d(i, j) = (r + s)/(q + r + s): t (both 0) is **unimportant**, e.g. medical tests"],
          ["Jaccard coefficient", "sim(i, j) = q/(q + r + s) = 1 − d(i, j) (asymmetric binary)"],
          ["Numeric", "**Euclidean** (most popular), **Manhattan** (city block), **Minkowski** with order h"],
          ["Ordinal", "Replace values by rank r, normalise z = (r − 1)/(M − 1) into [0, 1], then treat as numeric"],
          ["Text / vectors", "**Cosine similarity**: cos(d1, d2) = (d1 · d2)/(‖d1‖ ‖d2‖)"],
        ],
      },
      {
        k: "ul",
        items: [
          "Binary contingency table: **q** = both 1, **r** = i is 1 and j is 0, **s** = i is 0 and j is 1, **t** = both 0; p = q + r + s + t.",
          "Distance properties: **positive definiteness** (d(i, j) > 0 if i ≠ j, d(i, i) = 0), **symmetry** (d(i, j) = d(j, i)), **triangle inequality** (d(i, j) ≤ d(i, k) + d(k, j)).",
          "Cosine is used for documents with thousands of term-frequency attributes, gene features, information retrieval and biological taxonomy. Slide example: 25 / (6.481 × 4.12) ≈ 0.94.",
        ],
      },
      { k: "h", t: "Major clustering approaches (6c)" },
      {
        k: "table",
        rows: [
          ["Approach", "Idea", "Methods"],
          ["Partitioning", "Build partitions and evaluate them, e.g. minimise sum of squared errors", "k-means, k-medoids, CLARANS"],
          ["Hierarchical", "Hierarchical decomposition of the data", "DIANA, AGNES, BIRCH, CHAMELEON"],
          ["Density-based", "Connectivity and density functions", "DBSCAN, OPTICS, DenClue"],
          ["Grid-based", "Multiple-level granularity structure of cells", "STING, WaveCluster, CLIQUE"],
        ],
      },
      { k: "h", t: "k-means (6c)" },
      {
        k: "ul",
        items: [
          "Partition a database of n objects into **k** clusters, minimising the sum of squared distance. Heuristic methods: **k-means** (MacQueen '67, each cluster represented by its **centre/mean**) and **k-medoids / PAM** (Kaufman & Rousseeuw '87, each cluster represented by **one of its objects**).",
        ],
      },
      {
        k: "ex",
        title: "The four steps",
        lines: [
          "Partition the objects into k non-empty subsets (or pick k initial centroids).",
          "Compute seed points as the **centroids** (mean points) of the current clusters.",
          "Assign each object to the cluster with the **nearest** seed point (e.g. Euclidean distance).",
          "Go back to step 2; **stop when the assignment does not change**.",
        ],
      },
      {
        k: "ul",
        items: [
          "Slide example: 10 points, k = 2, starting centroids c1 = (3, 4), c2 = (7, 4). After iteration 1 the new centroids are (3, 6.25) and (6.83, 4).",
          "**How many clusters?** No truly optimal way; use heuristics, e.g. stop where adding a cluster no longer gives much better modelling (the marginal gain in explained variance drops).",
          "Increasing k always reduces SSE, but a good clustering with smaller k can beat a poor one with larger k.",
          "**Variants** differ in initial means, dissimilarity and how means are computed. **k-modes** handles categorical data (modes instead of means); **k-prototype** handles mixed data.",
          "**Limitations**: problems with clusters of differing sizes, densities and non-globular shapes; **sensitive to outliers**. **k-medoids** uses the most centrally located object (always a real data point) instead of the mean.",
          "Poor random initial centroids: run several times and keep the lowest SSE, or pick each new initial centroid **farthest** from those already chosen.",
        ],
      },
      { k: "h", t: "Hierarchical clustering (hierarchical 1–3)" },
      {
        k: "ul",
        items: [
          "Produces **nested** clusters as a tree, visualised as a **dendrogram** that records the sequence of merges or splits. Cut the dendrogram at a level to get the clusters.",
          "Uses the distance matrix; **does not need k** as input but needs a termination condition.",
          "**Agglomerative (AGNES)**: start with each point as its own cluster and **merge** the closest pair until one (or k) clusters remain. **More popular.**",
          "**Divisive (DIANA)**: start with one all-inclusive cluster and **split** until each point is alone (or k clusters).",
          "AGNES (Kaufmann & Rousseeuw, 1990) uses the single-link method and merges nodes with the least dissimilarity.",
          "Key operation: computing the **distance between two clusters** and updating the matrix after each merge.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Inter-cluster distance", "Definition"],
          ["MIN / single link", "Distance between the **two closest** points in the different clusters; determined by one pair (one link)"],
          ["MAX / complete link", "Distance between the **two most distant** points; determined by all pairs. Computed with max, but the pair to merge is still the one with the **minimum** of these distances"],
          ["Group average", "Average distance over all pairs"],
          ["Distance between centroids", "Distance between cluster centres"],
        ],
      },
      {
        k: "ex",
        title: "Slide example: 6 points",
        lines: [
          "First merges: {3, 6} and {2, 5} (the two shortest distances).",
          "Single link: dist({3,6}, {2,5}) = min(0.15, 0.25, 0.28, 0.39) = 0.15, so they merge next; then 4 joins (0.16), then 1 (0.22).",
          "Complete link: dist({3,6}, {2,5}) = max(…) = 0.39, so instead 4 joins {3,6} (0.22), then 1 joins {2,5} (0.34), and finally both groups merge (0.39).",
        ],
      },
    ],
  },
  {
    n: 7,
    title: "Association Analysis",
    files: ["MOOC - DM introduction: measures (Association Analysis)", "Topic 7b - Frequent Patterns and Apriori Algorithm", "Topic 7c - FP-Growth Algorithm"],
    summary: "Frequent patterns and market basket analysis, support, confidence and lift, the Apriori algorithm with candidate generation and pruning, and FP-Growth with the FP-tree.",
    blocks: [
      { k: "h", t: "What is association analysis? (measures deck)" },
      {
        k: "ul",
        items: [
          "Finding **frequent patterns, associations, correlations or causal structures** among sets of items in transactional, relational and other databases. Features are called **items**.",
          "**Frequent pattern**: a pattern (set of items, sequence…) that occurs frequently; features that occur together or are correlated.",
          "Applications: **market basket analysis** for cross-marketing, web log (click stream) analysis, DNA sequences, document summarization, plagiarism detection (baskets = documents, items = sentences), drug side-effects (baskets = patients).",
        ],
      },
      { k: "h", t: "Market basket analysis" },
      {
        k: "ul",
        items: [
          "The earliest form of frequent itemset mining: examine the products bought by thousands of consumers.",
          "Stores place related products together; direct marketers decide which new products to offer; inventory reorder points reflect demand for complementary products.",
          "Results read as percentages, e.g. “30% of people who buy frozen mutton also buy charcoal”, written as **left-hand side implies right-hand side** (antecedent → consequent).",
          "Uses: store layout, product bundling, promotions; tie-in tricks such as a sale on diapers while raising the price of milk.",
        ],
      },
      { k: "h", t: "Measures" },
      {
        k: "table",
        rows: [
          ["Measure", "Formula", "Meaning"],
          ["Support (usefulness)", "transactions containing the items / total transactions", "% of baskets where the rule is true (both sides present)"],
          ["Confidence (certainty)", "support(items) / support(antecedent)", "% of baskets with the left-hand item that also have the right-hand item"],
          ["Lift (correlation)", "confidence(A → B) / support(B)", "How much more often A appears with B than without it. **Lift < 1 means no cross-selling opportunity**"],
        ],
      },
      {
        k: "ex",
        title: "Example (measures deck, slide 11)",
        lines: [
          "5 transactions; milk appears in 3, chip in 2, both in 2.",
          "support(milk & chip) = 2/5 = 0.4; confidence(milk → chip) = 0.4/0.6 = 0.67; lift = 0.67/0.4 = 1.67.",
        ],
      },
      {
        k: "p",
        t: "**Two main processes**: (1) find itemsets above the **minimum support** (frequent itemsets); (2) generate rules above the **minimum confidence**. **Strong** rules satisfy both.",
      },
      { k: "h", t: "Frequent itemset basics (7b)" },
      {
        k: "ul",
        items: [
          "**Itemset**: a set of one or more items; a **k-itemset** has k items.",
          "**Support count** (absolute support): how often an itemset occurs. An itemset is **frequent** if its support is no less than the **min-support** threshold.",
          "Number of candidate k-itemsets from n items is nCk (n choose k).",
        ],
      },
      { k: "h", t: "Apriori (7b)" },
      {
        k: "ul",
        items: [
          "**Apriori property**: any **subset of a frequent itemset must be frequent** (if {milk, diaper, nuts} is frequent, so is {milk, diaper}).",
          "**Apriori pruning principle**: if an itemset is **infrequent**, its **supersets should not be generated or tested**.",
          "A **candidate generation-and-test** approach (Agrawal et al., 1993). Brute force over itemsets with **multiple database scans**.",
        ],
      },
      {
        k: "ex",
        title: "Generating candidates",
        lines: [
          "Self-join: join L(k−1) with itself to get candidate set Ck.",
          "Prune: remove any candidate with a (k−1)-subset that is not in L(k−1).",
          "Scan the database to count support; keep candidates meeting min-support as Lk. Repeat until no candidates are left.",
          "Slide example (min support 2): L2 = {AC, BC, BE, CE}. Self-join gives ABC, ACE, BCE; ABC is pruned (AB not in L2), ACE is pruned (AE not in L2), so L3 = {BCE}.",
        ],
      },
      {
        k: "ul",
        items: [
          "Rules from {A, C}: A → C and C → A, each kept if its confidence meets min-confidence.",
          "**Challenges**: multiple database scans, a huge number of candidates, tedious support counting.",
          "**Improvements**: reduce scans, shrink candidates, ease support counting; partitioning (scan the database only twice); sampling.",
          "Tools such as **Weka** can find frequent patterns and visualise rule sets.",
        ],
      },
      { k: "h", t: "FP-Growth (7c)" },
      {
        k: "p",
        t: "**Mining frequent patterns without candidate generation.** Two processes: (1) **construct the FP-tree**, (2) **mine the FP-tree**. It is **depth-first**, **divide-and-conquer**, and needs only **two scans** of the database.",
      },
      {
        k: "ex",
        title: "Building the FP-tree",
        lines: [
          "Scan 1: count each item's support (as in Apriori) and build the header table L in **descending support order**, e.g. {I2: 7, I1: 6, I3: 6, I4: 2, I5: 2}.",
          "Create the root, labelled “null”.",
          "Scan 2: sort each transaction's items in L order and add it as a branch. Where it **shares a prefix** with an existing path, **increment** those nodes' counts; create new nodes for the rest.",
          "The header table links each item to its occurrences in the tree (node-links).",
        ],
      },
      {
        k: "ex",
        title: "Mining the FP-tree",
        lines: [
          "Start from the **least frequent** item (e.g. I5) as a **suffix**.",
          "Collect its prefix paths: the **conditional pattern base**, e.g. {I2, I1: 1} and {I2, I1, I3: 1} for I5.",
          "Build its **conditional FP-tree**, dropping items below min support (I3 here), e.g. ⟨I2: 2, I1: 2⟩.",
          "Generate patterns from the combinations: {I2, I5: 2}, {I1, I5: 2}, {I2, I1, I5: 2}. Repeat for I4, I3, I1.",
        ],
      },
      {
        k: "table",
        rows: [
          ["", "Apriori", "FP-Growth"],
          ["Candidates", "Candidate generation and test", "**No** candidate generation"],
          ["Search", "Breadth-first, brute force", "**Depth-first**, divide and conquer"],
          ["Database scans", "Multiple", "**Two**"],
          ["Structure", "Candidate sets Ck and frequent sets Lk", "Compressed **FP-tree**"],
        ],
      },
      {
        k: "ul",
        items: [
          "**Benefits of FP-growth**: decomposes the mining task and database by frequent patterns (focused search of smaller databases); no candidate generation or test; compressed database; no repeated scans; basic operations are counting local frequent items and building sub FP-trees. It **scales better than Apriori** as the support threshold drops.",
        ],
      },
    ],
  },
];
