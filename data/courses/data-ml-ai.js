window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};

Object.assign(window.TECHSPACE_COURSES, {
    r: {
        id: "r",
        title: "R Programming",
        category: "Data Science",
        difficulty: "Intermediate",
        intro: "R is a statistical computing and graphics language widely used in biostatistics, econometrics, academic research, and tidyverse data analysis.",
        prerequisites: ["Basic statistics concepts (mean, median, tables)"],
        outcomes: ["Work with vectors and data.frame objects", "Clean and summarize tabular data with dplyr pipelines", "Build layered statistical plots with ggplot2"],
        modules: [{
            title: "1. Vectors, Data Frames & ggplot2",
            summary: "Analyze datasets with vectorized R expressions and tidyverse pipes.",
            lessons: [{
                title: "Vectors, Data Frames & Summary Stats",
                overview: "R treats vectorized arrays (c(1, 2, 3)) and data.frame tables as first-class primitives using <- for assignment.",
                why: "Statistical modeling, hypothesis tests, and publication-grade ggplot2 visuals require just a few lines of R.",
                steps: ["Create vectors with c().", "Build tables with data.frame().", "Inspect with summary() and filter using bracket indexing or dplyr::filter()."],
                syntax: "scores <- c(82, 91, 76, 88)\nmean(scores)",
                examples: [{
                    title: "Student Data Frame Analysis",
                    lang: "R",
                    code: "df <- data.frame(\n  name = c('Asha', 'Ravi', 'Meera'),\n  marks = c(92, 74, 88)\n)\nhigh <- df[df$marks >= 85, ]\nprint(high)\ncat('Mean:', mean(df$marks), '\\n')",
                    output: "   name marks\n1  Asha    92\n3 Meera    88\nMean: 84.66667",
                    lineByLine: ["df$marks accesses the marks column vector.", "df[condition, ] keeps matching rows and all columns."]
                }],
                useCases: ["Clinical trial & bioinformatics analysis", "A/B testing and regression modeling"],
                commonErrors: ["Forgetting na.rm = TRUE in mean(x, na.rm = TRUE) when NA values exist."],
                bestPractices: ["Use <- for variable assignment and tidyverse pipes (|>) for readable pipelines."],
                recap: "R excels at vectorized statistical summaries and tidy tabular workflows.",
                practice: "Compute the median of c(10, 20, NA, 40) safely.",
                solution: "median(c(10, 20, NA, 40), na.rm = TRUE) # 20"
            }],
            practicalTask: { title: "ggplot2 Scatter Plot", goal: "Plot mpg vs hp using ggplot(mtcars, aes(x=hp, y=mpg)) + geom_point().", steps: ["Load library(ggplot2).", "Add geom_smooth(method='lm')."], expected: "Scatter plot with linear trendline." },
            quiz: [{ q: "Which argument tells R functions like mean() to ignore missing NA values?", options: ["ignore_na=1", "na.rm = TRUE", "skipna=True"], answer: 1, explanation: "na.rm = TRUE removes NA values before computing the statistic." }]
        }],
        projects: [{
            title: "Survey Data Summary Report in R",
            difficulty: "Intermediate",
            description: "Clean CSV survey data, handle NAs, compute group averages, and export a ggplot2 chart.",
            skills: ["R Data Frames", "dplyr", "ggplot2"],
            requirements: ["Remove NA entries cleanly.", "Group by category and plot bar chart."],
            setup: "RStudio or R 4.x with tidyverse.",
            plan: ["read.csv('survey.csv').", "Summarize with group_by() |> summarize().", "Save plot with ggsave()."],
            starterCode: "df |> group_by(dept) |> summarize(avg = mean(score, na.rm=TRUE))",
            explanation: "The native pipe |> chains tidyverse verbs cleanly from top to bottom.",
            expectedResult: "Reproducible statistical summary and PNG chart.",
            extensions: ["Render as an R Markdown / Quarto HTML report."]
        }]
    },

    numpy: {
        id: "numpy",
        title: "NumPy",
        category: "Data Science",
        difficulty: "Beginner",
        intro: "NumPy is the numerical foundation of Python Data Science and ML—providing fast C-backed N-dimensional arrays (ndarray), broadcasting, and linear algebra.",
        prerequisites: ["Python basics (lists, loops, indexing)"],
        outcomes: ["Create and reshape ndarray tensors", "Replace slow Python loops with vectorized arithmetic and broadcasting", "Compute matrix products, masks, and aggregations"],
        modules: [{
            title: "1. ndarrays, Vectorization & Broadcasting",
            summary: "Perform fast array mathematics without slow Python for-loops.",
            lessons: [{
                title: "Creating Arrays, Shapes & Vectorized Math",
                overview: "A NumPy ndarray stores homogeneous numbers in contiguous memory, enabling operations across millions of numbers in milliseconds.",
                why: "Pandas, Scikit-learn, TensorFlow, and PyTorch all build directly on NumPy array semantics.",
                steps: ["Import import numpy as np.", "Create arrays via np.array(), np.zeros(), np.arange(), np.linspace().", "Check .shape and .dtype."],
                syntax: "import numpy as np\na = np.array([1, 2, 3])\nprint(a * 10, a.shape)",
                examples: [{
                    title: "Vectorized Normalization & Boolean Masking",
                    lang: "Python (NumPy)",
                    code: "import numpy as np\n\nscores = np.array([65, 80, 92, 54, 88])\nnorm = (scores - scores.mean()) / scores.std()\npassing = scores[scores >= 70]\nprint('Mean:', scores.mean(), 'Passing:', passing)",
                    output: "Mean: 75.8 Passing: [80 92 88]",
                    lineByLine: ["scores >= 70 creates a boolean mask [False, True, True, False, True].", "Indexing with that mask filters elements in C speed."]
                }],
                useCases: ["Image pixel arrays", "Feature matrix preprocessing", "Linear algebra & simulations"],
                commonErrors: ["Using Python 'and'/'or' on NumPy boolean arrays instead of bitwise '&' and '|' with parentheses."],
                bestPractices: ["Use vectorized operations instead of element-by-element Python loops."],
                recap: "NumPy ndarrays power vectorized math, boolean masking, and broadcasting across shapes.",
                practice: "Create a 2x3 matrix of ones and multiply every element by 5.",
                solution: "import numpy as np\nprint(np.ones((2, 3)) * 5)"
            }],
            practicalTask: { title: "Matrix Dot Product", goal: "Multiply a (2,3) and (3,2) array using the @ operator.", steps: ["Create A and B with np.arange().reshape().", "Compute A @ B and verify shape (2, 2)."], expected: "Produces (2, 2) matrix product." },
            quiz: [{ q: "Which operator performs matrix multiplication in NumPy?", options: ["*", "@", "&"], answer: 1, explanation: "* is element-wise multiplication; @ is matrix multiplication." }]
        }],
        projects: [{
            title: "Image Brightness & Grayscale Matrix Processor",
            difficulty: "Beginner",
            description: "Represent RGB pixel arrays in NumPy, convert to grayscale using weighted dot product, and clip brightness values cleanly.",
            skills: ["NumPy Broadcasting", "Dot Product", "np.clip"],
            requirements: ["Convert (H, W, 3) array to (H, W) grayscale.", "Clamp values to [0, 255]."],
            setup: "pip install numpy",
            plan: ["Generate or load RGB array.", "Apply [0.299, 0.587, 0.114] weights.", "Clip with np.clip(..., 0, 255)."],
            starterCode: "gray = np.clip(rgb @ np.array([0.299, 0.587, 0.114]), 0, 255).astype(np.uint8)",
            explanation: "Matrix multiplication across the last color axis converts millions of pixels in one vectorized step.",
            expectedResult: "Fast pure-NumPy image transformation.",
            extensions: ["Add horizontal flip via slicing [:, ::-1]."]
        }]
    },

    pandas: {
        id: "pandas",
        title: "Pandas",
        category: "Data Science",
        difficulty: "Beginner",
        intro: "Pandas is Python's essential library for loading, cleaning, filtering, grouping, and joining tabular datasets with DataFrames and Series.",
        prerequisites: ["Python & NumPy basics"],
        outcomes: ["Inspect CSV/JSON tables with head(), info(), and describe()", "Select rows/columns cleanly using .loc and boolean filters", "Clean missing values and aggregate with groupby()"],
        modules: [{
            title: "1. DataFrames, Cleaning & GroupBy",
            summary: "Turn messy real-world datasets into clean analytical summaries.",
            lessons: [{
                title: "Filtering, Missing Data & GroupBy Aggregation",
                overview: "A Pandas DataFrame is a 2D labeled table where each column is a Series supporting vectorized filtering and SQL-like groupby aggregations.",
                why: "Over 70% of real Data Science work is cleaning nulls, duplicates, and inconsistent types before modeling.",
                steps: ["Load data with pd.read_csv().", "Inspect nulls via df.isna().sum().", "Filter with df[df['col'] > val] and aggregate with df.groupby('cat')['sales'].sum()."],
                syntax: "df.groupby('category')['revenue'].agg(['count', 'mean', 'sum'])",
                examples: [{
                    title: "Sales Cleanup & GroupBy Summary",
                    lang: "Python (Pandas)",
                    code: "import pandas as pd\n\ndf = pd.DataFrame({\n    'dept': ['AI', 'Web', 'AI', 'Web'],\n    'students': [40, 55, None, 45]\n})\ndf['students'] = df['students'].fillna(df['students'].median())\nprint(df.groupby('dept')['students'].sum())",
                    output: "dept\nAI     85.0\nWeb   100.0\nName: students, dtype: float64",
                    lineByLine: ["fillna replaces NaN cleanly.", "groupby('dept')['students'].sum() totals each department."]
                }],
                useCases: ["Exploratory Data Analysis (EDA)", "Financial & e-commerce reporting", "ML feature prep"],
                commonErrors: ["Chained indexing (df[cond]['col'] = x) triggering SettingWithCopyWarning instead of df.loc[cond, 'col'] = x."],
                bestPractices: ["Always use .loc[row_mask, col] when assigning filtered values."],
                recap: "Pandas makes CSV loading, missing-value handling, and groupby summaries concise and fast.",
                practice: "Filter a DataFrame df for rows where df['marks'] >= 80 and df['active'] == True.",
                solution: "df[(df['marks'] >= 80) & (df['active'] == True)]"
            }],
            practicalTask: { title: "Merge Two Tables", goal: "Join orders and customers DataFrames using pd.merge(..., on='customer_id', how='left').", steps: ["Create both DataFrames.", "Merge and verify unmatched rows."], expected: "Clean left-joined analytical table." },
            quiz: [{ q: "Which accessor is safest for label-based row/column assignment in Pandas?", options: [".iloc", ".loc", ".at_bad"], answer: 1, explanation: ".loc[mask, col] avoids SettingWithCopyWarning." }]
        }],
        projects: [{
            title: "Retail Sales Data Cleaner & KPI Report",
            difficulty: "Beginner",
            description: "Clean missing prices, drop duplicate orders, parse timestamps, and export monthly revenue summaries.",
            skills: ["Pandas", "Data Cleaning", "GroupBy", "Datetime"],
            requirements: ["Convert dates with pd.to_datetime.", "Compute monthly totals via .dt.to_period('M')."],
            setup: "pip install pandas",
            plan: ["Load sample CSV.", "Drop duplicates and fill missing values.", "Group by month and export CSV."],
            starterCode: "df['date'] = pd.to_datetime(df['date'])",
            explanation: "dt accessor unlocks fast month/year extraction across entire columns.",
            expectedResult: "Clean monthly KPI summary table.",
            extensions: ["Plot monthly bar chart directly with df.plot(kind='bar')."]
        }]
    },

    matplotlib: {
        id: "matplotlib",
        title: "Matplotlib",
        category: "Data Science",
        difficulty: "Beginner",
        intro: "Matplotlib is Python's foundational plotting library for creating line charts, bar graphs, histograms, scatter plots, and multi-panel figures.",
        prerequisites: ["Python basics (NumPy helpful)"],
        outcomes: ["Use the Object-Oriented Figure/Axes API (fig, ax = plt.subplots())", "Customize titles, axis labels, legends, and grids", "Save high-DPI figures for reports"],
        modules: [{
            title: "1. Figures, Axes & Core Chart Types",
            summary: "Build clear, labeled charts using plt.subplots().",
            lessons: [{
                title: "Line, Bar & Scatter Plots with fig, ax",
                overview: "Using fig, ax = plt.subplots() gives exact control over axes, labels, legends, and subplots.",
                why: "Explicit Axes objects scale cleanly from single charts to 2x2 dashboard grids without hidden global state bugs.",
                steps: ["Import import matplotlib.pyplot as plt.", "Create fig, ax = plt.subplots(figsize=(8, 4)).", "Call ax.plot(), ax.set_title(), ax.set_xlabel(), ax.legend()."],
                syntax: "fig, ax = plt.subplots()\nax.plot(x, y, marker='o')\nfig.savefig('chart.png', dpi=150)",
                examples: [{
                    title: "Course Growth Line Chart",
                    lang: "Python (Matplotlib)",
                    code: "import matplotlib.pyplot as plt\n\nweeks = [1, 2, 3, 4]\nlessons = [3, 7, 12, 20]\n\nfig, ax = plt.subplots(figsize=(7, 4))\nax.plot(weeks, lessons, marker='o', linewidth=2, label='Completed')\nax.set_title('Weekly Learning Progress')\nax.set_xlabel('Week')\nax.set_ylabel('Lessons')\nax.grid(True, alpha=0.3)\nax.legend()\nplt.tight_layout()\nplt.show()",
                    output: "Displays a crisp line chart with circular markers, gridlines, legend, and clean margins.",
                    lineByLine: ["plt.tight_layout() prevents axis labels from clipping on save."]
                }],
                useCases: ["ML training loss curves", "Academic & portfolio reports"],
                commonErrors: ["Forgetting plt.tight_layout(), clipping long axis labels in saved PNGs."],
                bestPractices: ["Prefer fig, ax = plt.subplots() over stateful plt.plot() calls."],
                recap: "fig, ax = plt.subplots() provides clean, publication-ready plotting control.",
                practice: "Create a bar chart comparing 3 languages using ax.bar(names, values).",
                solution: "fig, ax = plt.subplots(); ax.bar(['Py','JS','Go'], [82, 141, 10]); plt.show()"
            }],
            practicalTask: { title: "Side-by-Side Subplots", goal: "Render a 1x2 figure with a histogram on the left and scatter plot on the right.", steps: ["Call plt.subplots(1, 2, figsize=(10, 4)).", "Plot on ax[0] and ax[1]."], expected: "Two aligned panels." },
            quiz: [{ q: "Which function prevents axis titles and tick labels from overlapping or clipping?", options: ["plt.tight_layout()", "plt.clear()", "plt.resize()"], answer: 0, explanation: "tight_layout() adjusts subplot padding automatically." }]
        }],
        projects: [{
            title: "Training Metrics Visualizer",
            difficulty: "Beginner",
            description: "Plot training vs validation loss and accuracy side-by-side from simulated epoch logs.",
            skills: ["Matplotlib Subplots", "Legends", "Annotations"],
            requirements: ["2-panel figure.", "Annotate lowest validation loss epoch."],
            setup: "pip install matplotlib",
            plan: ["Create epoch lists.", "Plot two curves per panel.", "Save 300 DPI PNG."],
            starterCode: "fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))",
            explanation: "Comparing train vs val curves visually reveals overfitting immediately.",
            expectedResult: "Clear diagnostic ML figure.",
            extensions: ["Add shaded confidence band with ax.fill_between."]
        }]
    },

    seaborn: {
        id: "seaborn",
        title: "Seaborn",
        category: "Data Science",
        difficulty: "Beginner",
        intro: "Seaborn builds on Matplotlib to make statistical visualizations—distributions, boxplots, pairplots, and correlation heatmaps—effortless with Pandas DataFrames.",
        prerequisites: ["Pandas & basic Matplotlib"],
        outcomes: ["Plot histograms, KDEs, boxplots, and violin plots", "Reveal correlations with sns.heatmap(df.corr(), annot=True)", "Split visuals by category using hue="],
        modules: [{
            title: "1. Statistical Distributions & Heatmaps",
            summary: "Discover outliers, class splits, and feature correlations in one line.",
            lessons: [{
                title: "histplot, boxplot & Correlation Heatmap",
                overview: "Seaborn accepts a Pandas DataFrame via data=df and automatically handles colors and legends via hue='category'.",
                why: "During EDA, checking distributions and correlations before training ML models saves hours of guesswork.",
                steps: ["Import import seaborn as sns.", "Set theme with sns.set_theme(style='whitegrid').", "Pass data=df, x='...', y='...', hue='...'."],
                syntax: "sns.boxplot(data=df, x='category', y='score', hue='level')",
                examples: [{
                    title: "Correlation Heatmap on Numeric Features",
                    lang: "Python (Seaborn)",
                    code: "import seaborn as sns\nimport matplotlib.pyplot as plt\n\ndf = sns.load_dataset('iris')\ncorr = df.select_dtypes('number').corr()\nsns.heatmap(corr, annot=True, cmap='coolwarm', fmt='.2f')\nplt.title('Feature Correlations')\nplt.show()",
                    output: "Renders a color-coded correlation matrix with 2-decimal values inside each cell.",
                    lineByLine: ["select_dtypes('number') excludes string columns before .corr()."]
                }],
                useCases: ["EDA in Jupyter Notebooks", "Comparing distributions across experiment groups"],
                commonErrors: ["Calling df.corr() when string columns are still present (raises ValueError in newer Pandas)."],
                bestPractices: ["Always pass numeric_only=True or select numeric columns before .corr()."],
                recap: "Seaborn turns Pandas tables into clean statistical plots with minimal code.",
                practice: "Plot a histogram with KDE curve for column 'sepal_length' in iris.",
                solution: "sns.histplot(data=df, x='sepal_length', kde=True)"
            }],
            practicalTask: { title: "Pairplot Explorer", goal: "Visualize pairwise relationships in iris colored by species.", steps: ["Call sns.pairplot(df, hue='species')."], expected: "Multi-feature scatter matrix." },
            quiz: [{ q: "Which Seaborn parameter splits a plot into colored groups by a categorical column?", options: ["group=", "hue=", "split="], answer: 1, explanation: "hue maps a column to color palette and adds a legend." }]
        }],
        projects: [{
            title: "Student Performance EDA Visual Pack",
            difficulty: "Beginner",
            description: "Generate a 3-chart statistical report analyzing study hours, attendance, and exam scores.",
            skills: ["Seaborn", "Pandas", "Correlation Analysis"],
            requirements: ["Histogram, boxplot, and correlation heatmap."],
            setup: "pip install seaborn pandas matplotlib",
            plan: ["Load CSV.", "Generate histplot, boxplot, heatmap.", "Write 3 insights."],
            starterCode: "sns.set_theme(style='whitegrid')",
            explanation: "Boxplots expose median, quartiles, and outliers immediately.",
            expectedResult: "Cohesive statistical report.",
            extensions: ["Use sns.regplot for regression trendlines."]
        }]
    },

    scipy: {
        id: "scipy",
        title: "SciPy",
        category: "Data Science",
        difficulty: "Intermediate",
        intro: "SciPy extends NumPy with scientific algorithms for optimization, statistical hypothesis testing, signal filtering, interpolation, and linear algebra.",
        prerequisites: ["Python & NumPy basics"],
        outcomes: ["Run t-tests and p-value checks using scipy.stats", "Minimize functions and fit curves using scipy.optimize", "Solve numerical integration and signal tasks"],
        modules: [{
            title: "1. Statistics & Optimization with SciPy",
            summary: "Test hypotheses rigorously and fit curves to noisy measurements.",
            lessons: [{
                title: "Hypothesis Testing (scipy.stats) & Curve Fitting",
                overview: "scipy.stats provides probability distributions and statistical tests (ttest_ind, pearsonr), while scipy.optimize solves minimization and curve fitting.",
                why: "Real A/B tests and engineering experiments require statistical significance checks—not eyeballing averages.",
                steps: ["Import from scipy import stats, optimize.", "Run stats.ttest_ind(group_a, group_b) to get t-stat and p-value.", "Use optimize.curve_fit(model_fn, x, y) to fit parameters."],
                syntax: "from scipy import stats\nt_stat, p_val = stats.ttest_ind(a, b)",
                examples: [{
                    title: "A/B Test Significance Check",
                    lang: "Python (SciPy)",
                    code: "from scipy import stats\n\ngroup_a = [72, 75, 70, 74, 71]\ngroup_b = [81, 84, 79, 85, 82]\nt_stat, p_val = stats.ttest_ind(group_a, group_b)\nprint(f't={t_stat:.3f}, p={p_val:.6f}')",
                    output: "t=-7.506, p=0.000069 (statistically significant difference at alpha=0.05)",
                    lineByLine: ["p < 0.05 indicates the difference between groups is unlikely due to random chance alone."]
                }],
                useCases: ["Product A/B testing", "Physics & engineering curve fitting", "Signal denoising"],
                commonErrors: ["Confusing p-value with effect size—always report both mean difference and p-value."],
                bestPractices: ["Check normality/variance assumptions or use stats.mannwhitneyu for non-normal data."],
                recap: "SciPy gives reliable numerical optimization and statistical hypothesis testing.",
                practice: "Compute Pearson correlation and p-value between [1,2,3,4] and [2,4,6,8].",
                solution: "from scipy.stats import pearsonr\nprint(pearsonr([1,2,3,4], [2,4,6,8]))"
            }],
            practicalTask: { title: "Curve Fit Experiment", goal: "Fit y = a*x + b to noisy linear points using optimize.curve_fit.", steps: ["Define def linear(x, a, b): return a*x + b.", "Call optimize.curve_fit(linear, x, y)."], expected: "Recovers approximate slope and intercept." },
            quiz: [{ q: "Which SciPy submodule provides statistical distributions and t-tests?", options: ["scipy.linalg", "scipy.stats", "scipy.io"], answer: 1, explanation: "scipy.stats contains distributions, correlation, and hypothesis tests." }]
        }],
        projects: [{
            title: "A/B Experiment Significance Analyzer",
            difficulty: "Intermediate",
            description: "Build a Python script taking two experiment cohorts and reporting t-test, Mann-Whitney U, and confidence intervals.",
            skills: ["scipy.stats", "NumPy", "Hypothesis Testing"],
            requirements: ["Print p-value and clear decision threshold."],
            setup: "pip install scipy numpy",
            plan: ["Load cohort arrays.", "Run parametric & non-parametric tests.", "Format summary."],
            starterCode: "u_stat, p_mw = stats.mannwhitneyu(a, b)",
            explanation: "Running Mann-Whitney alongside t-test guards against skewed sample distributions.",
            expectedResult: "Trustworthy A/B decision report.",
            extensions: ["Add Cohen's d effect size."]
        }]
    },

    plotly: {
        id: "plotly",
        title: "Plotly",
        category: "Data Science",
        difficulty: "Intermediate",
        intro: "Plotly creates interactive, zoomable, hover-enabled charts and web dashboards in Python and JavaScript.",
        prerequisites: ["Python & Pandas basics"],
        outcomes: ["Build interactive charts in one line with plotly.express", "Customize hover tooltips, themes, and animations", "Export standalone interactive HTML charts"],
        modules: [{
            title: "1. Interactive Charts with Plotly Express",
            summary: "Turn DataFrames into zoomable browser-ready visualizations.",
            lessons: [{
                title: "plotly.express & Exporting HTML",
                overview: "plotly.express (px) generates rich interactive scatter, line, bar, and choropleth charts from Pandas DataFrames.",
                why: "Stakeholders can hover over points, zoom into ranges, and toggle legend traces directly in a webpage.",
                steps: ["Import import plotly.express as px.", "Call fig = px.scatter(df, x=..., y=..., color=..., hover_data=[...]).", "Call fig.write_html('chart.html') or fig.show()."],
                syntax: "fig = px.line(df, x='date', y='users', title='Growth')\nfig.write_html('growth.html')",
                examples: [{
                    title: "Interactive Bubble Scatter Plot",
                    lang: "Python (Plotly)",
                    code: "import plotly.express as px\n\ndf = px.data.gapminder().query('year == 2007')\nfig = px.scatter(\n    df, x='gdpPercap', y='lifeExp', size='pop', color='continent',\n    hover_name='country', log_x=True, title='Life Expectancy vs GDP (2007)'\n)\nfig.show()",
                    output: "Opens an interactive chart where hovering any bubble reveals country name, GDP, population, and life expectancy.",
                    lineByLine: ["log_x=True spreads skewed GDP values cleanly across the x-axis."]
                }],
                useCases: ["Interactive executive dashboards", "Financial time-series", "Dash web apps"],
                commonErrors: ["Trying to render massive >1M-point scatter plots without px.scatter(..., render_mode='webgl')."],
                bestPractices: ["Use fig.write_html(..., include_plotlyjs='cdn') for lightweight shareable HTML reports."],
                recap: "Plotly Express builds interactive, shareable HTML charts straight from Pandas.",
                practice: "Write a px.bar call plotting 'city' vs 'sales' colored by 'region'.",
                solution: "fig = px.bar(df, x='city', y='sales', color='region')"
            }],
            practicalTask: { title: "Shareable HTML Dashboard Chart", goal: "Save an interactive Plotly chart to an HTML file.", steps: ["Build fig with px.line or px.bar.", "Save via fig.write_html('out.html')."], expected: "Opens interactively in any browser." },
            quiz: [{ q: "Which Plotly Express method exports a standalone interactive webpage?", options: ["fig.save_png()", "fig.write_html()", "fig.export_pdf()"], answer: 1, explanation: "fig.write_html() embeds interactive Plotly JS and data into an HTML file." }]
        }],
        projects: [{
            title: "Interactive Climate Trends Explorer",
            difficulty: "Intermediate",
            description: "Build a multi-chart interactive HTML report with range sliders and dropdown filters using Plotly.",
            skills: ["Plotly Express", "Pandas", "Interactive HTML"],
            requirements: ["Interactive hover tooltips.", "Range slider on time axis."],
            setup: "pip install plotly pandas",
            plan: ["Load time-series CSV.", "Create px.line with fig.update_xaxes(rangeslider_visible=True).", "Export HTML."],
            starterCode: "fig.update_xaxes(rangeslider_visible=True)",
            explanation: "Range sliders let users inspect decades or single months effortlessly.",
            expectedResult: "Shareable interactive data story.",
            extensions: ["Wrap inside a Dash app."]
        }]
    },

    jupyter: {
        id: "jupyter",
        title: "Jupyter",
        category: "Data Science",
        difficulty: "Beginner",
        intro: "Jupyter Notebook and JupyterLab combine live executable code cells, Markdown documentation, equations, and inline plots in one interactive workspace.",
        prerequisites: ["Python installed"],
        outcomes: ["Navigate Command vs Edit modes and keyboard shortcuts", "Document experiments cleanly with Markdown & LaTeX", "Keep notebooks reproducible with Restart & Run All"],
        modules: [{
            title: "1. Interactive Notebooks & Reproducibility",
            summary: "Work effectively in cells without hidden out-of-order state bugs.",
            lessons: [{
                title: "Cells, Magic Commands & Clean Execution Order",
                overview: "Jupyter runs code cell-by-cell against a live Python kernel, supporting %timeit and %%bash magic commands.",
                why: "Exploratory analysis and ML prototyping are much faster when data stays loaded in memory between iterations.",
                steps: ["Install via pip install jupyterlab.", "Use Esc (Command mode: A/B to add cells, M/Y for Markdown/Code).", "Run 'Kernel -> Restart & Run All' before sharing any notebook."],
                syntax: "%timeit sum(range(1000))\n!pip list",
                examples: [{
                    title: "Benchmarking with %timeit Magic",
                    lang: "Jupyter Cell",
                    code: "# Cell 1: Compare list vs generator speed\n%timeit sum([x*x for x in range(10000)])\n%timeit sum(x*x for x in range(10000))",
                    output: "1000 loops, best of 5: ~420 us per loop",
                    lineByLine: ["% prefix runs line magics; %% runs cell-wide magics like %%time."]
                }],
                useCases: ["Data exploration & EDA", "Teaching & technical tutorials", "ML model experiments"],
                commonErrors: ["Running cells out of order so the notebook breaks when someone else runs it top-to-bottom."],
                bestPractices: ["Always Restart Kernel & Run All before committing a .ipynb file."],
                recap: "Jupyter pairs live iterative code with Markdown storytelling—just verify top-to-bottom execution.",
                practice: "Which shortcut converts a selected cell to Markdown in Command mode?",
                solution: "Press Esc then M (and Y to switch back to Code)."
            }],
            practicalTask: { title: "Reproducible EDA Notebook", goal: "Create a 4-cell notebook with Markdown intro, imports, summary stats, and a plot.", steps: ["Add clear headings.", "Test Restart & Run All."], expected: "Sequential [1], [2], [3], [4] execution numbers." },
            quiz: [{ q: "Why should you run 'Restart & Run All' before sharing a Jupyter notebook?", options: ["Compresses images", "Verifies there is no hidden out-of-order variable state", "Deletes outputs"], answer: 1, explanation: "Running top-to-bottom from a fresh kernel proves reproducibility." }]
        }],
        projects: [{
            title: "Reproducible Dataset Story Notebook",
            difficulty: "Beginner",
            description: "Author a clean JupyterLab notebook combining Markdown narrative, Pandas tables, and Matplotlib charts.",
            skills: ["JupyterLab", "Markdown", "Magics", "Reproducibility"],
            requirements: ["Zero errors on Restart & Run All.", "Include %timeit comparison."],
            setup: "pip install jupyterlab pandas matplotlib",
            plan: ["Structure Problem -> Data -> Cleaning -> Visuals -> Conclusion.", "Verify fresh run."],
            starterCode: "# %% [markdown]\n# ## Analysis Overview",
            explanation: "Narrative Markdown turns raw code cells into readable engineering reports.",
            expectedResult: "Portfolio-ready .ipynb notebook.",
            extensions: ["Export to HTML via jupyter nbconvert --to html."]
        }]
    },

    julia: {
        id: "julia",
        title: "Julia",
        category: "Data Science",
        difficulty: "Intermediate",
        intro: "Julia is a high-level dynamic language designed from the ground up for scientific computing—combining Python-like readability with C-like JIT speed via multiple dispatch.",
        prerequisites: ["Basic programming & math"],
        outcomes: ["Understand multiple dispatch on types", "Broadcast functions across arrays with dot syntax (f.(x))", "Solve linear algebra cleanly"],
        modules: [{
            title: "1. Multiple Dispatch & Dot Broadcasting",
            summary: "Write math-friendly code compiled to fast machine instructions via LLVM.",
            lessons: [{
                title: "Dot Broadcasting (.) & Multiple Dispatch",
                overview: "In Julia, appending a dot to any function or operator (sin.(x), x .+ 1) broadcasts it element-wise at compiled speed.",
                why: "Unlike Python where loops are slow, Julia compiles native loops and dispatches specialized methods based on all argument types.",
                steps: ["Remember arrays in Julia are 1-indexed.", "Use . before operators/functions to vectorize.", "Specialize functions with ::Type annotations."],
                syntax: "f(x::Int) = x * 2\nf(x::String) = x * x\n[1, 2, 3] .^ 2",
                examples: [{
                    title: "Vectorized Broadcasting & Dispatch",
                    lang: "Julia",
                    code: "square(x::Number) = x^2\nxs = [1, 2, 3, 4]\nprintln(square.(xs))",
                    output: "[1, 4, 9, 16]",
                    lineByLine: ["square.(xs) fuses element-wise without writing a separate vectorized wrapper."]
                }],
                useCases: ["Differential equations (SciML)", "Optimization & quantitative finance", "Physics simulations"],
                commonErrors: ["Using 0-based indexing like arr[0] (Julia uses 1-based indexing arr[1])."],
                bestPractices: ["Keep types consistent inside performance-critical loops (type stability)."],
                recap: "Julia merges clean mathematical syntax with LLVM-compiled multiple dispatch.",
                practice: "Write a Julia expression adding 10 to every element of [5, 10, 15].",
                solution: "[5, 10, 15] .+ 10"
            }],
            practicalTask: { title: "Julia Matrix Solver", goal: "Solve Ax = b using Julia's built-in backslash operator A \\ b.", steps: ["Define 2x2 matrix A and vector b.", "Print A \\ b."], expected: "Exact linear system solution." },
            quiz: [{ q: "What index is the first element of a standard Julia array?", options: ["0", "1", "-1"], answer: 1, explanation: "Julia uses 1-based indexing." }]
        }],
        projects: [{
            title: "Monte Carlo Pi Estimator in Julia",
            difficulty: "Intermediate",
            description: "Estimate Pi using 1,000,000 random points and benchmark speed with @time.",
            skills: ["Julia Loops", "Broadcasting", "@time Benchmarking"],
            requirements: ["Avoid global variables inside hot loop (wrap in a function)."],
            setup: "julia estimate_pi.jl",
            plan: ["Write estimate_pi(n) function.", "Count x^2 + y^2 <= 1.0.", "Benchmark with @time."],
            starterCode: "function est_pi(n)\n  inside = 0\n  for _ in 1:n; inside += (rand()^2 + rand()^2 <= 1); end\n  4 * inside / n\nend",
            explanation: "Wrapping loops in functions lets Julia infer concrete types and compile tight native loops.",
            expectedResult: "Sub-10ms estimation of Pi.",
            extensions: ["Parallelize across threads with Threads.@threads."]
        }]
    },

    scala: {
        id: "scala",
        title: "Scala",
        category: "Data Science",
        difficulty: "Advanced",
        intro: "Scala blends object-oriented and functional programming on the JVM—powering Apache Spark big-data pipelines and resilient Akka/Pekko services.",
        prerequisites: ["Java or Python/TypeScript familiarity"],
        outcomes: ["Use immutable val, case class, and pattern matching", "Transform collections with map, filter, and flatMap", "Understand functional data pipelines for Apache Spark"],
        modules: [{
            title: "1. Case Classes, Pattern Matching & Collections",
            summary: "Write concise, type-safe functional pipelines on the JVM.",
            lessons: [{
                title: "val, case class & Pattern Matching",
                overview: "Scala's case classes give concise immutable data records that work seamlessly with match expressions.",
                why: "Big-data engines like Apache Spark rely on immutable functional transformations across distributed clusters.",
                steps: ["Prefer val over var.", "Model records with case class.", "Transform lists with .filter, .map, .groupBy."],
                syntax: "case class Event(kind: String, ms: Int)\nval fast = events.filter(_.ms < 100)",
                examples: [{
                    title: "Functional Pipeline in Scala 3",
                    lang: "Scala 3",
                    code: "case class Course(name: String, level: String)\n\n@main def run(): Unit =\n  val list = List(Course(\"Scala\", \"Advanced\"), Course(\"Spark\", \"Intermediate\"))\n  val names = list.filter(_.level == \"Advanced\").map(_.name)\n  println(names)",
                    output: "List(Scala)",
                    lineByLine: ["_.level is shorthand for c => c.level."]
                }],
                useCases: ["Apache Spark ETL pipelines", "Kafka stream processing", "Play/http4s JVM backends"],
                commonErrors: ["Using null instead of Option[T] (Some / None)."],
                bestPractices: ["Model optional values with Option[T] and errors with Either[Err, Val]."],
                recap: "Scala combines strong static types, case classes, and clean functional collection pipelines.",
                practice: "Double every even number in List(1, 2, 3, 4) using collect or filter+map.",
                solution: "List(1, 2, 3, 4).filter(_ % 2 == 0).map(_ * 2)"
            }],
            practicalTask: { title: "Option Pattern Match", goal: "Handle Option[String] safely with match { case Some(v) => ... case None => ... }.", steps: ["Define helper returning Option.", "Match both branches."], expected: "Zero NullPointerExceptions." },
            quiz: [{ q: "Which Scala construct creates an immutable data model with built-in equality and pattern matching?", options: ["var struct", "case class", "object trait"], answer: 1, explanation: "case class generates equals, hashCode, copy, and unapply." }]
        }],
        projects: [{
            title: "Functional Log Analytics Pipeline in Scala",
            difficulty: "Advanced",
            description: "Parse log records into case classes and group/aggregate counts purely with immutable Scala collections.",
            skills: ["Scala 3", "Case Classes", "groupBy", "Option"],
            requirements: ["Zero mutable vars.", "Handle malformed lines with Option."],
            setup: "scala-cli run logs.scala",
            plan: ["Write parseLine(s): Option[Log].", "Use flatMap(parseLine) to drop bad rows.", "Aggregate via groupMapReduce."],
            starterCode: "lines.flatMap(parseLine).groupMapReduce(_.level)(_ => 1)(_ + _)",
            explanation: "flatMap automatically unwraps Some(x) and discards None.",
            expectedResult: "Pure functional analytics module.",
            extensions: ["Adapt logic to Apache Spark Dataset[Log]."]
        }]
    },

    ai: {
        id: "ai",
        title: "Artificial Intelligence",
        category: "Artificial Intelligence",
        difficulty: "Beginner",
        intro: "Artificial Intelligence studies algorithms that reason, search, plan, and learn—from classical graph search (BFS, A*) to modern agentic systems.",
        prerequisites: ["Basic Python (lists, dicts, queues)"],
        outcomes: ["Understand Narrow AI vs AGI, symbolic AI vs machine learning", "Implement BFS and A* heuristic search", "Design rule-based and tool-using AI workflows"],
        modules: [{
            title: "1. Search, Heuristics & Intelligent Agents",
            summary: "Understand how AI agents perceive state, search actions, and reach goals.",
            lessons: [{
                title: "State Spaces, BFS & A* Heuristic Search",
                overview: "Classical AI models problems as graphs of states and actions; BFS finds shortest unweighted paths while A* uses a heuristic h(n) to guide search faster.",
                why: "Pathfinding in robotics, maps, games, and planning agents all rely on heuristic search.",
                steps: ["Define start state, goal test, and neighbor transitions.", "Use collections.deque for Breadth-First Search.", "Use heapq priority queue ordered by g(n) + h(n) for A*."],
                syntax: "f(n) = g(n) + h(n)  # cost so far + estimated distance to goal",
                examples: [{
                    title: "BFS Shortest Path Finder",
                    lang: "Python",
                    code: "from collections import deque\n\ngraph = {'A': ['B', 'C'], 'B': ['D'], 'C': ['D'], 'D': []}\n\ndef bfs(start, goal):\n    q = deque([(start, [start])])\n    seen = {start}\n    while q:\n        node, path = q.popleft()\n        if node == goal: return path\n        for nxt in graph[node]:\n            if nxt not in seen:\n                seen.add(nxt)\n                q.append((nxt, path + [nxt]))\n\nprint(bfs('A', 'D'))",
                    output: "['A', 'B', 'D']",
                    lineByLine: ["deque.popleft() guarantees O(1) FIFO ordering so the first goal hit is shortest."]
                }],
                useCases: ["GPS routing & robotics navigation", "Game NPC pathfinding", "Automated planning agents"],
                commonErrors: ["Forgetting a visited set in cyclic graphs, causing an infinite loop."],
                bestPractices: ["Ensure A* heuristics are admissible (never overestimate true cost) to guarantee optimal paths."],
                recap: "AI problem-solving frames tasks as state-space search guided by costs and heuristics.",
                practice: "Why does BFS find the shortest path in an unweighted graph while DFS might not?",
                solution: "BFS explores all nodes at distance d before distance d+1."
            }],
            practicalTask: { title: "Grid Maze Solver", goal: "Adapt BFS to find the shortest path on a 2D 0/1 grid.", steps: ["Represent walls as 1 and open cells as 0.", "Explore 4-directional neighbors."], expected: "Returns shortest step count." },
            quiz: [{ q: "In A* search f(n) = g(n) + h(n), what does h(n) represent?", options: ["Exact cost already spent", "Heuristic estimate from node n to the goal", "Number of visited nodes"], answer: 1, explanation: "h(n) estimates remaining distance to the goal." }]
        }],
        projects: [{
            title: "2D A* Pathfinding Visualizer / CLI",
            difficulty: "Intermediate",
            description: "Implement A* search with Manhattan distance heuristic on a 2D grid with obstacles.",
            skills: ["heapq", "Heuristics", "State Graphs"],
            requirements: ["Use Manhattan distance |x1-x2| + |y1-y2|.", "Print path marked with '*'."],
            setup: "Standard Python 3.",
            plan: ["Define grid and neighbors.", "Push (f, g, pos, path) to heapq.", "Reconstruct optimal route."],
            starterCode: "def h(a, b): return abs(a[0]-b[0]) + abs(a[1]-b[1])",
            explanation: "Manhattan distance never overestimates 4-way grid moves, guaranteeing optimality.",
            expectedResult: "Optimal grid pathfinder.",
            extensions: ["Compare nodes expanded vs Dijkstra (h=0)."]
        }]
    },

    "machine-learning": {
        id: "machine-learning",
        title: "Machine Learning",
        category: "Machine Learning",
        difficulty: "Intermediate",
        intro: "Machine Learning enables software to learn patterns from historical data to classify, predict, and cluster without hard-coded rules.",
        prerequisites: ["Python, NumPy, Pandas basics"],
        outcomes: ["Distinguish supervised vs unsupervised learning", "Avoid data leakage with train/test splits and Pipelines", "Evaluate models with accuracy, precision, recall, and RMSE"],
        modules: [{
            title: "1. ML Workflow, Train/Test Split & Evaluation",
            summary: "Train reliable models without overfitting or data leakage.",
            lessons: [{
                title: "Bias-Variance, Train/Test Split & Leakage Prevention",
                overview: "Splitting data into training and unseen test sets measures real generalization instead of memorization.",
                why: "Fitting scalers or imputers on the entire dataset before splitting leaks test distribution info and inflates scores falsely.",
                steps: ["Split X, y via train_test_split(X, y, test_size=0.2, random_state=42).", "Put preprocessing + model inside a Pipeline.", "Evaluate on X_test only once at the end."],
                syntax: "pipe = make_pipeline(StandardScaler(), LogisticRegression())\npipe.fit(X_train, y_train)",
                examples: [{
                    title: "Leak-Free Classification Pipeline",
                    lang: "Python (ML)",
                    code: "from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\nX = [[1, 20], [2, 25], [8, 80], [9, 90], [1.5, 22], [8.5, 85]]\ny = [0, 0, 1, 1, 0, 1]\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.33, random_state=42)\nclf = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_tr, y_tr)\nprint('Test accuracy:', clf.score(X_te, y_te))",
                    output: "Test accuracy: 1.0",
                    lineByLine: ["make_pipeline fits StandardScaler strictly on X_tr, then transforms X_te cleanly."]
                }],
                useCases: ["Spam & fraud detection", "Credit risk & churn prediction", "Demand forecasting"],
                commonErrors: ["Evaluating accuracy on imbalanced datasets (99% negative) where predicting all-0 gets 99% accuracy but 0% recall."],
                bestPractices: ["Use F1/ROC-AUC for imbalanced classes and cross_val_score for small datasets."],
                recap: "Pipelines + held-out test sets + appropriate metrics keep ML evaluations honest.",
                practice: "Why is accuracy misleading if 98% of transactions are legitimate and 2% are fraud?",
                solution: "A dummy model predicting 'not fraud' every time gets 98% accuracy while catching 0% of actual fraud."
            }],
            practicalTask: { title: "Cross-Validation Check", goal: "Run 5-fold cross_val_score on a dataset.", steps: ["Import cross_val_score.", "Report mean and std accuracy."], expected: "Stable generalization estimate." },
            quiz: [{ q: "Why should feature scaling happen INSIDE a scikit-learn Pipeline after splitting train/test?", options: ["Faster disk save", "Prevents test-set statistics from leaking into training", "Required for Pandas"], answer: 1, explanation: "Scaling before splitting leaks mean/std of test rows into training." }]
        }],
        projects: [{
            title: "Student Pass/Fail & Score Predictor",
            difficulty: "Intermediate",
            description: "Compare Logistic Regression and Random Forest using stratified cross-validation and confusion matrices.",
            skills: ["Train/Test Split", "Pipelines", "Precision/Recall"],
            requirements: ["No data leakage.", "Print classification_report."],
            setup: "pip install scikit-learn pandas",
            plan: ["Prepare features.", "Split stratified.", "Evaluate two models."],
            starterCode: "train_test_split(X, y, stratify=y, random_state=42)",
            explanation: "stratify=y keeps class proportions balanced across train and test.",
            expectedResult: "Honest ML benchmark report.",
            extensions: ["Tune hyperparameters with GridSearchCV."]
        }]
    },

    "deep-learning": {
        id: "deep-learning",
        title: "Deep Learning",
        category: "Machine Learning",
        difficulty: "Advanced",
        intro: "Deep Learning stacks multiple parameterized layers with nonlinear activations to learn hierarchical features directly from raw text, audio, and images.",
        prerequisites: ["Python, NumPy, and Machine Learning basics"],
        outcomes: ["Understand forward pass, loss functions, backpropagation, and Adam", "Use BatchNorm, Dropout, and ReLU activations", "Recognize CNNs for vision and Transformers for sequences"],
        modules: [{
            title: "1. Multilayer Perceptrons, Backprop & Regularization",
            summary: "Understand how deep networks train via gradient descent.",
            lessons: [{
                title: "Layers, ReLU, Loss & Backpropagation",
                overview: "Each dense layer computes W*x + b followed by a nonlinearity like ReLU(z) = max(0, z); backpropagation computes gradients via the chain rule.",
                why: "Without nonlinear activations, stacking 100 linear layers collapses into a single linear equation.",
                steps: ["Zero optimizer gradients each step.", "Compute forward predictions and loss.", "Run loss.backward() and optimizer.step()."],
                syntax: "ReLU(x) = max(0, x)\nDropout(p=0.2) randomly zeroes 20% of activations during training",
                examples: [{
                    title: "Single Neuron Forward + Gradient Update in NumPy",
                    lang: "Python (NumPy)",
                    code: "import numpy as np\n\nx, y_true = 2.0, 10.0\nw, lr = 1.0, 0.05\nfor step in range(5):\n    y_pred = w * x\n    loss = (y_pred - y_true) ** 2\n    grad_w = 2 * (y_pred - y_true) * x\n    w -= lr * grad_w\n    print(f'step {step}: w={w:.3f}, loss={loss:.3f}')",
                    output: "step 0: w=2.600, loss=64.000 ... step 4: w=4.938, loss=0.041",
                    lineByLine: ["grad_w = d(loss)/dw tells us which direction reduces error.", "w converges toward 5.0 (since 5.0 * 2.0 = 10.0)."]
                }],
                useCases: ["Image recognition (CNNs)", "Speech & translation (Transformers)", "Recommendation engines"],
                commonErrors: ["Forgetting model.eval() during inference when Dropout/BatchNorm are present."],
                bestPractices: ["Use AdamW with weight decay and monitor validation loss for early stopping."],
                recap: "Deep networks learn hierarchical representations by repeating forward pass -> loss -> backprop -> weight update.",
                practice: "Why are activation functions like ReLU essential between linear layers?",
                solution: "They introduce nonlinearity so stacked layers can approximate complex curved decision boundaries."
            }],
            practicalTask: { title: "Plot Activation Functions", goal: "Compute and compare ReLU, Sigmoid, and Tanh over [-5, 5].", steps: ["Use np.linspace(-5, 5, 100).", "Compare output ranges."], expected: "ReLU >= 0, Sigmoid in (0,1), Tanh in (-1,1)." },
            quiz: [{ q: "Why must you call model.eval() before testing a PyTorch deep network?", options: ["Frees GPU memory", "Disables Dropout randomness and freezes BatchNorm running stats", "Doubles learning rate"], answer: 1, explanation: "Dropout and BatchNorm behave differently during training vs evaluation." }]
        }],
        projects: [{
            title: "MNIST Digit Classifier MLP",
            difficulty: "Advanced",
            description: "Train a 3-layer neural network with ReLU and Dropout to classify handwritten digits.",
            skills: ["Deep Learning", "Backprop", "Dropout", "PyTorch/TF"],
            requirements: ["Achieve >96% test accuracy.", "Plot training vs validation loss."],
            setup: "pip install torch torchvision",
            plan: ["Load MNIST.", "Build Linear->ReLU->Dropout->Linear.", "Train 5 epochs and evaluate."],
            starterCode: "nn.Sequential(nn.Flatten(), nn.Linear(784, 128), nn.ReLU(), nn.Dropout(0.2), nn.Linear(128, 10))",
            explanation: "Flatten converts 28x28 images into 784-length vectors.",
            expectedResult: "Accurate digit recognizer.",
            extensions: ["Upgrade to Conv2d CNN layers."]
        }]
    },

    "generative-ai": {
        id: "generative-ai",
        title: "Generative AI",
        category: "Generative AI",
        difficulty: "Intermediate",
        intro: "Generative AI focuses on Large Language Models (LLMs), diffusion models, structured prompt engineering, embeddings, and Retrieval-Augmented Generation (RAG).",
        prerequisites: ["Python and HTTP API basics"],
        outcomes: [
            "Design reliable prompts (system instructions, few-shot, JSON schema)",
            "Build Retrieval-Augmented Generation (RAG) pipelines with embeddings",
            "Protect LLM backends with secret management and prompt-injection guards"
        ],
        modules: [{
            title: "1. Prompt Engineering, RAG & Safe API Integration",
            summary: "Build grounded, reliable AI apps without hallucination or leaked keys.",
            lessons: [{
                title: "Structured Prompting, Embeddings & RAG Architecture",
                overview: "RAG retrieves relevant verified chunks from your own documents using vector similarity and supplies them to an LLM so answers stay grounded.",
                why: "Raw LLMs hallucinate private or recent facts and have fixed knowledge cutoffs; RAG solves both without expensive retraining.",
                steps: [
                    "Chunk source documents into ~300-500 token passages.",
                    "Compute vector embeddings and rank top-K chunks via cosine similarity.",
                    "Call the LLM ONLY from a backend server reading API keys from environment variables."
                ],
                syntax: "similarity = dot(query_vec, doc_vec) / (norm(query_vec) * norm(doc_vec))",
                examples: [{
                    title: "Cosine Similarity Retrieval Step in Python",
                    lang: "Python",
                    code: "import math\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    na = math.sqrt(sum(x * x for x in a))\n    nb = math.sqrt(sum(y * y for y in b))\n    return dot / (na * nb)\n\nq = [0.9, 0.1]\ndocs = [('Python basics', [0.88, 0.15]), ('Cooking recipe', [0.1, 0.95])]\nranked = sorted(docs, key=lambda d: cosine(q, d[1]), reverse=True)\nprint('Top match:', ranked[0][0])",
                    output: "Top match: Python basics",
                    lineByLine: ["Higher cosine similarity (closer to 1.0) indicates semantically closer vectors."]
                }],
                useCases: ["Documentation Q&A chatbots", "Code explanation tutors", "Study quiz generators"],
                commonErrors: ["Placing LLM API keys in frontend JavaScript where anyone can inspect Network/DevTools and steal them."],
                bestPractices: ["Always proxy LLM requests through a backend server with rate limiting and input validation."],
                recap: "Combine backend API security, structured prompts, and RAG retrieval for trustworthy GenAI apps.",
                practice: "Why should a RAG prompt instruct the model to say 'I don't know' when context lacks the answer?",
                solution: "To prevent the LLM from fabricating plausible-sounding but false answers (hallucinations)."
            }],
            practicalTask: { title: "Few-Shot Quiz Prompt", goal: "Write a system + user prompt producing strict JSON quiz questions.", steps: ["Specify exact JSON keys: q, options, answer.", "Provide 1 example."], expected: "Consistent parseable JSON output." },
            quiz: [{ q: "Where must your LLM API key (e.g., GEMINI_API_KEY) live?", options: ["Inside index.html", "Inside server-side environment variables (.env)", "In localStorage"], answer: 1, explanation: "Frontend code is public; API keys must stay strictly on the backend." }]
        }],
        projects: [{
            title: "Grounded Course Q&A RAG Service",
            difficulty: "Advanced",
            description: "Build a secure backend service retrieving top matching course lessons via cosine similarity and answering with citations.",
            skills: ["RAG", "Embeddings", "Backend Proxy", "Prompt Guardrails"],
            requirements: ["Keep API key in .env.", "Cite matching module titles."],
            setup: "Node.js Express or Python FastAPI backend.",
            plan: ["Index lesson text.", "Retrieve top-3 chunks.", "Send grounded prompt to LLM API."],
            starterCode: "const prompt = `Answer ONLY using this context:\\n${chunks.join('\\n')}`;",
            explanation: "Separating retrieval from generation keeps answers verifiable.",
            expectedResult: "Citation-backed study assistant.",
            extensions: ["Add streaming SSE responses."]
        }]
    },

    tensorflow: {
        id: "tensorflow",
        title: "TensorFlow",
        category: "Machine Learning",
        difficulty: "Intermediate",
        intro: "TensorFlow + Keras is Google's production-ready deep learning ecosystem for building, training, and deploying neural networks on CPUs, GPUs, and mobile/web (TF.js/TFLite).",
        prerequisites: ["Python & NumPy basics"],
        outcomes: ["Build Sequential and Functional Keras models", "Compile with optimizers, losses, and callbacks (EarlyStopping)", "Export SavedModel / Keras artifacts for deployment"],
        modules: [{
            title: "1. Keras Sequential API & Training",
            summary: "Define, compile, fit, and evaluate neural networks cleanly.",
            lessons: [{
                title: "tf.keras.Sequential, compile & fit",
                overview: "Keras provides high-level layers (Dense, Conv2D, Dropout) that compile into optimized TensorFlow computation graphs.",
                why: "You can go from idea to trained model with EarlyStopping and TensorBoard logging in very few lines.",
                steps: ["Stack layers inside tf.keras.Sequential([...]).", "Call model.compile(optimizer='adam', loss=..., metrics=['accuracy']).", "Train with model.fit(X_train, y_train, validation_split=0.2)."],
                syntax: "model = tf.keras.Sequential([tf.keras.layers.Dense(32, activation='relu'), tf.keras.layers.Dense(1)])",
                examples: [{
                    title: "Binary Classifier in Keras",
                    lang: "Python (TensorFlow)",
                    code: "import tensorflow as tf\nimport numpy as np\n\nX = np.random.randn(100, 4)\ny = (X.sum(axis=1) > 0).astype(int)\n\nmodel = tf.keras.Sequential([\n    tf.keras.layers.Input(shape=(4,)),\n    tf.keras.layers.Dense(16, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])\nmodel.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])\nmodel.fit(X, y, epochs=5, verbose=0)\nprint('Eval:', model.evaluate(X, y, verbose=0))",
                    output: "Eval: [0.48, 0.86] (loss and accuracy)",
                    lineByLine: ["sigmoid squeezes output into probability [0, 1] matching binary_crossentropy."]
                }],
                useCases: ["Production vision/tabular models", "Edge deployment via TFLite"],
                commonErrors: ["Using accuracy loss/metrics mismatch or forgetting activation='sigmoid'/'softmax' when expected by loss."],
                bestPractices: ["Use tf.keras.callbacks.EarlyStopping(restore_best_weights=True)."],
                recap: "tf.keras streamlines building, training, and exporting neural networks.",
                practice: "Which output activation and loss pair works for 10-class classification with integer labels?",
                solution: "Dense(10) + SparseCategoricalCrossentropy(from_logits=True) (or softmax + SparseCategoricalCrossentropy)."
            }],
            practicalTask: { title: "EarlyStopping Callback", goal: "Attach EarlyStopping(patience=3) to model.fit().", steps: ["Monitor 'val_loss'.", "Set restore_best_weights=True."], expected: "Training halts automatically when validation loss stops improving." },
            quiz: [{ q: "Which method configures the optimizer, loss function, and metrics in Keras?", options: ["model.build()", "model.compile()", "model.train()"], answer: 1, explanation: "model.compile() binds optimizer, loss, and metrics before model.fit()." }]
        }],
        projects: [{
            title: "Tabular Churn Classifier with Keras",
            difficulty: "Intermediate",
            description: "Build a binary classifier using Normalization layer, Dense+Dropout, and EarlyStopping.",
            skills: ["TensorFlow", "Keras", "Callbacks"],
            requirements: ["Include Normalization layer.", "Save best model."],
            setup: "pip install tensorflow",
            plan: ["Normalize inputs.", "Compile binary model.", "Train with validation split."],
            starterCode: "cb = tf.keras.callbacks.EarlyStopping(patience=3, restore_best_weights=True)",
            explanation: "Embedding Normalization inside the model ensures inference uses exact training scaling.",
            expectedResult: "Deployable .keras model file.",
            extensions: ["Convert to TFLite."]
        }]
    },

    pytorch: {
        id: "pytorch",
        title: "PyTorch",
        category: "Machine Learning",
        difficulty: "Intermediate",
        intro: "PyTorch is the leading deep learning framework for AI research and production LLMs—built on dynamic computation graphs, tensors, autograd, and nn.Module.",
        prerequisites: ["Python & NumPy"],
        outcomes: ["Manipulate GPU/CPU torch.Tensor objects", "Build custom models subclassing nn.Module", "Write clean training & evaluation loops with zero_grad and no_grad"],
        modules: [{
            title: "1. Tensors, Autograd & Training Loops",
            summary: "Control every step of forward pass, loss, and backward gradients.",
            lessons: [{
                title: "nn.Module & The 5-Step Training Loop",
                overview: "PyTorch defines models via nn.Module and trains them with an explicit loop: zero_grad -> forward -> loss -> backward -> step.",
                why: "Explicit loops make debugging shapes, custom losses, and multi-modal architectures transparent.",
                steps: ["Define layers in __init__ and forward() inside nn.Module.", "Wrap evaluation in with torch.no_grad(): after model.eval().", "Always call optimizer.zero_grad() before loss.backward()."],
                syntax: "optimizer.zero_grad()\nloss = criterion(model(x), y)\nloss.backward()\noptimizer.step()",
                examples: [{
                    title: "Minimal Linear Regression in PyTorch",
                    lang: "Python (PyTorch)",
                    code: "import torch\nimport torch.nn as nn\n\nx = torch.tensor([[1.0], [2.0], [3.0]])\ny = torch.tensor([[2.0], [4.0], [6.0]])\nmodel = nn.Linear(1, 1)\nopt = torch.optim.SGD(model.parameters(), lr=0.05)\nloss_fn = nn.MSELoss()\n\nfor _ in range(100):\n    opt.zero_grad()\n    loss = loss_fn(model(x), y)\n    loss.backward()\n    opt.step()\n\nwith torch.no_grad():\n    print('Pred for 5:', model(torch.tensor([[5.0]])).item())",
                    output: "Pred for 5: ~9.99",
                    lineByLine: ["loss.backward() populates .grad on every parameter via autograd.", "torch.no_grad() skips gradient tracking during evaluation."]
                }],
                useCases: ["Transformer & LLM fine-tuning", "Computer vision research", "Custom neural architectures"],
                commonErrors: ["Forgetting optimizer.zero_grad(), causing gradients to accumulate across batches unintentionally."],
                bestPractices: ["Keep device = 'cuda' if torch.cuda.is_available() else 'cpu' consistent across model and tensors."],
                recap: "PyTorch pairs NumPy-like tensors with autograd and explicit, debuggable training loops.",
                practice: "Why do we wrap inference in with torch.no_grad():?",
                solution: "It disables gradient graph construction, saving memory and speeding up evaluation."
            }],
            practicalTask: { title: "Custom MLP Class", goal: "Subclass nn.Module with 2 Linear layers and ReLU.", steps: ["Call super().__init__().", "Implement forward(self, x)."], expected: "Clean forward pass on batch tensor." },
            quiz: [{ q: "What happens if you omit optimizer.zero_grad() inside a PyTorch training loop?", options: ["SyntaxError", "Gradients accumulate from previous steps", "Weights reset to zero"], answer: 1, explanation: "PyTorch accumulates .grad buffers by default unless cleared with zero_grad()." }]
        }],
        projects: [{
            title: "PyTorch Tabular Classifier with DataLoader",
            difficulty: "Intermediate",
            description: "Wrap tensors in TensorDataset + DataLoader and train a batched MLP with AdamW.",
            skills: ["PyTorch", "nn.Module", "DataLoader", "Autograd"],
            requirements: ["Shuffle training batches.", "Compute validation accuracy under torch.no_grad()."],
            setup: "pip install torch",
            plan: ["Create Dataset/DataLoader.", "Write train_epoch and eval_epoch helpers.", "Save state_dict."],
            starterCode: "loader = DataLoader(TensorDataset(X_t, y_t), batch_size=32, shuffle=True)",
            explanation: "DataLoader handles mini-batching and shuffling cleanly.",
            expectedResult: "Modular PyTorch training pipeline.",
            extensions: ["Add learning rate scheduler."]
        }]
    },

    "scikit-learn": {
        id: "scikit-learn",
        title: "Scikit-learn",
        category: "Machine Learning",
        difficulty: "Beginner",
        intro: "Scikit-learn is Python's standard classical ML library—offering consistent .fit()/.predict() APIs for regression, classification, clustering, and preprocessing.",
        prerequisites: ["Python, NumPy, Pandas"],
        outcomes: ["Use estimator API (.fit, .predict, .score)", "Combine ColumnTransformer and Pipeline for mixed numeric/text columns", "Evaluate models with confusion_matrix and classification_report"],
        modules: [{
            title: "1. Estimators, ColumnTransformer & Metrics",
            summary: "Build end-to-end tabular ML pipelines cleanly.",
            lessons: [{
                title: "Unified Estimator API & ColumnTransformer",
                overview: "Every Scikit-learn model shares .fit(X, y) and .predict(X), making it trivial to swap RandomForest for LogisticRegression.",
                why: "ColumnTransformer applies scaling to numeric columns and OneHotEncoder to categorical columns in one reproducible pipeline.",
                steps: ["Define numeric and categorical column lists.", "Build ColumnTransformer.", "Chain with classifier inside Pipeline."],
                syntax: "model = Pipeline([('prep', ct), ('clf', RandomForestClassifier())])",
                examples: [{
                    title: "Iris Classifier & Evaluation Report",
                    lang: "Python (Scikit-learn)",
                    code: "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_iris(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42)\nclf = RandomForestClassifier(n_estimators=50, random_state=42).fit(X_tr, y_tr)\nprint('Accuracy:', accuracy_score(y_te, clf.predict(X_te)))",
                    output: "Accuracy: 1.0",
                    lineByLine: ["Setting random_state makes splits and trees reproducible."]
                }],
                useCases: ["Tabular classification/regression", "Customer segmentation (KMeans)", "Baseline ML benchmarks"],
                commonErrors: ["Calling .fit_transform(X_test) instead of .transform(X_test) on a scaler."],
                bestPractices: ["Use handle_unknown='ignore' on OneHotEncoder so unseen categories at inference don't crash."],
                recap: "Scikit-learn's Pipeline + ColumnTransformer keeps tabular ML clean and leak-free.",
                practice: "Swap RandomForestClassifier for KNeighborsClassifier(n_neighbors=3) on Iris.",
                solution: "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=3).fit(X_tr, y_tr)"
            }],
            practicalTask: { title: "KMeans Clustering", goal: "Cluster 2D points into 3 groups using KMeans(n_clusters=3).", steps: ["Fit KMeans on X.", "Inspect clf.cluster_centers_."], expected: "3 cluster centroids." },
            quiz: [{ q: "Which Scikit-learn method should be called on test data after fitting a StandardScaler on training data?", options: ["fit_transform()", "transform()", "fit()"], answer: 1, explanation: "Only transform() should run on test data so training statistics are preserved." }]
        }],
        projects: [{
            title: "House Price Regression Pipeline",
            difficulty: "Beginner",
            description: "Predict housing prices using SimpleImputer, OneHotEncoder, and GradientBoostingRegressor inside a single Pipeline.",
            skills: ["ColumnTransformer", "Pipeline", "MAE / RMSE"],
            requirements: ["Handle missing values automatically.", "Report MAE via mean_absolute_error."],
            setup: "pip install scikit-learn pandas",
            plan: ["Split train/test.", "Build preprocessor + regressor pipeline.", "Evaluate MAE."],
            starterCode: "mean_absolute_error(y_test, pipe.predict(X_test))",
            explanation: "Pipelines save preprocessing + model together in one joblib artifact.",
            expectedResult: "Production-ready regression pipeline.",
            extensions: ["Compare Ridge vs RandomForestRegressor."]
        }]
    },

    "neural-networks": {
        id: "neural-networks",
        title: "Neural Networks",
        category: "Artificial Intelligence",
        difficulty: "Intermediate",
        intro: "Understand how artificial neurons compute weighted sums, apply activation functions, learn decision boundaries via gradient descent, and generalize to unseen inputs.",
        prerequisites: ["Python & basic algebra (dots/slopes)"],
        outcomes: ["Implement a perceptron and multi-layer network from scratch in NumPy", "Explain weights, biases, activations, and loss surfaces", "Diagnose underfitting vs overfitting"],
        modules: [{
            title: "1. Perceptrons, Hidden Layers & Learning",
            summary: "Demystify neural networks by coding forward passes from scratch.",
            lessons: [{
                title: "Artificial Neuron: Weights, Bias & Activation",
                overview: "A neuron computes z = w·x + b and passes z through a nonlinear activation like sigmoid(z) = 1 / (1 + e^-z).",
                why: "Seeing the raw math removes the 'black box' mystery before using PyTorch or TensorFlow.",
                steps: ["Multiply inputs by weights and add bias.", "Apply sigmoid or ReLU.", "Adjust weights opposite to the loss gradient."],
                syntax: "z = np.dot(w, x) + b\na = 1 / (1 + np.exp(-z))",
                examples: [{
                    title: "2-Input Neuron Computing OR Gate",
                    lang: "Python (NumPy)",
                    code: "import numpy as np\n\ndef sigmoid(z): return 1 / (1 + np.exp(-z))\n\nw = np.array([5.0, 5.0])\nb = -2.5\nfor x in [(0,0), (0,1), (1,0), (1,1)]:\n    out = sigmoid(np.dot(w, x) + b)\n    print(x, '->', round(float(out), 3))",
                    output: "(0, 0) -> 0.076\n(0, 1) -> 0.924\n(1, 0) -> 0.924\n(1, 1) -> 0.999",
                    lineByLine: ["Bias -2.5 keeps (0,0) near 0 while either 1 pushes z positive (+2.5)."]
                }],
                useCases: ["Foundational understanding for all DL/GenAI", "XOR & nonlinear classification"],
                commonErrors: ["Trying to solve XOR with a single linear layer (requires at least 1 hidden layer)."],
                bestPractices: ["Initialize weights randomly (He/Xavier), never all zeros, to break symmetry."],
                recap: "A single neuron creates a linear boundary; stacking hidden layers bends space to solve XOR and complex patterns.",
                practice: "Change bias b in the OR gate to -7.5—which logic gate does it approximate now?",
                solution: "AND gate: only (1, 1) gives 5 + 5 - 7.5 = +2.5 (> 0.5 output)."
            }],
            practicalTask: { title: "2-Layer XOR Forward Pass", goal: "Combine two hidden neurons + 1 output neuron to solve XOR.", steps: ["Layer 1 computes OR and NAND.", "Output neuron computes AND of both."], expected: "Outputs ~0 for (0,0),(1,1) and ~1 for (0,1),(1,0)." },
            quiz: [{ q: "Why can a single-layer perceptron NOT solve XOR?", options: ["Too slow", "XOR is not linearly separable", "Sigmoid cannot output 0"], answer: 1, explanation: "A single straight line cannot separate (0,0),(1,1) from (0,1),(1,0)." }]
        }],
        projects: [{
            title: "Pure NumPy 2-Layer Neural Network",
            difficulty: "Intermediate",
            description: "Implement forward + backward propagation in pure NumPy to train a 2-layer XOR solver from random weights.",
            skills: ["NumPy", "Backpropagation", "Sigmoid Derivative"],
            requirements: ["Zero PyTorch/TensorFlow imports.", "Loss drops below 0.01."],
            setup: "pip install numpy",
            plan: ["Initialize W1, b1, W2, b2.", "Loop 5000 epochs updating gradients.", "Print final predictions."],
            starterCode: "d_sig = lambda a: a * (1 - a)",
            explanation: "Writing backprop once in NumPy cements how chain rule updates every weight.",
            expectedResult: "Working XOR solver from scratch.",
            extensions: ["Visualize decision boundary with Matplotlib contourf."]
        }]
    },

    nlp: {
        id: "nlp",
        title: "Natural Language Processing",
        category: "Artificial Intelligence",
        difficulty: "Intermediate",
        intro: "Natural Language Processing (NLP) teaches computers to tokenize, embed, classify, search, and generate human text.",
        prerequisites: ["Python & Machine Learning basics"],
        outcomes: ["Clean and tokenize text cleanly", "Build TF-IDF + LogisticRegression text classifiers", "Understand word/sentence embeddings and Transformer attention"],
        modules: [{
            title: "1. Tokenization, TF-IDF & Text Classification",
            summary: "Turn raw sentences into numerical vectors for search and classification.",
            lessons: [{
                title: "TF-IDF Vectorization & Sentiment Classification",
                overview: "TF-IDF scores words higher when they appear often in a document but rarely across all documents.",
                why: "Simple TF-IDF + linear models run in milliseconds and serve as strong baselines before deploying heavy LLMs.",
                steps: ["Tokenize & vectorize text with TfidfVectorizer.", "Train a classifier (LogisticRegression or LinearSVC).", "Inspect top weighted n-grams."],
                syntax: "pipe = make_pipeline(TfidfVectorizer(ngram_range=(1,2)), LogisticRegression())",
                examples: [{
                    title: "Mini Support Ticket Classifier",
                    lang: "Python (Scikit-learn)",
                    code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\ntexts = ['cannot login password reset', 'invoice payment failed', 'forgot password link broken', 'refund card charged twice']\nlabels = ['auth', 'billing', 'auth', 'billing']\n\nmodel = make_pipeline(TfidfVectorizer(), LogisticRegression()).fit(texts, labels)\nprint(model.predict(['reset my password please']))",
                    output: "['auth']",
                    lineByLine: ["TfidfVectorizer turns variable-length text into fixed-width sparse vectors automatically."]
                }],
                useCases: ["Spam & intent routing", "Document search", "LLM preprocessing & RAG"],
                commonErrors: ["Fitting TfidfVectorizer before train/test split (leaking test vocabulary)."],
                bestPractices: ["Start with TF-IDF baseline before reaching for GPU Transformer models."],
                recap: "TF-IDF converts text into weighted term vectors for fast classification and retrieval.",
                practice: "Add ngram_range=(1, 2) to TfidfVectorizer—what extra features does it create?",
                solution: "It creates 2-word phrase features (bigrams) like 'password reset' alongside single words."
            }],
            practicalTask: { title: "Cosine Search Engine", goal: "Rank 5 FAQ entries against a user query using TfidfVectorizer + cosine_similarity.", steps: ["Fit vectorizer on FAQs.", "Transform query and sort similarities."], expected: "Returns most relevant FAQ." },
            quiz: [{ q: "Why does IDF (Inverse Document Frequency) down-weight words like 'the' and 'is'?", options: ["They are short", "They appear in nearly every document and carry low distinguishing signal", "They have uppercase letters"], answer: 1, explanation: "Common words across all documents get low IDF weight." }]
        }],
        projects: [{
            title: "Intent Router & FAQ Searcher",
            difficulty: "Intermediate",
            description: "Classify incoming student questions into course categories and retrieve top matching FAQ answers.",
            skills: ["TfidfVectorizer", "LogisticRegression", "Cosine Similarity"],
            requirements: ["Pipeline with train/test evaluation.", "Query ranking function."],
            setup: "pip install scikit-learn",
            plan: ["Prepare labeled phrases.", "Train TF-IDF classifier.", "Rank matching answers."],
            starterCode: "from sklearn.metrics.pairwise import cosine_similarity",
            explanation: "Hybrid classification + retrieval powers fast customer support tools.",
            expectedResult: "Instant zero-GPU NLP router.",
            extensions: ["Swap TF-IDF for sentence-transformers embeddings."]
        }]
    },

    "computer-vision": {
        id: "computer-vision",
        title: "Computer Vision",
        category: "Artificial Intelligence",
        difficulty: "Intermediate",
        intro: "Computer Vision enables software to inspect, filter, detect, and classify visual patterns inside images and video frames using OpenCV and CNNs.",
        prerequisites: ["Python & NumPy arrays"],
        outcomes: ["Represent images as (H, W, C) NumPy arrays", "Apply blur, edge detection (Canny), and thresholding", "Understand Convolutional Neural Networks (Conv2D, Pooling)"],
        modules: [{
            title: "1. Image Arrays, Filters & CNN Basics",
            summary: "Process pixels as NumPy matrices and understand convolutional feature maps.",
            lessons: [{
                title: "Images as Tensors, Convolutions & Edge Detection",
                overview: "A digital color image is a 3D array of shape (Height, Width, 3); sliding a small 3x3 kernel across pixels detects edges, blurs, or textures.",
                why: "Convolutional layers learn those 3x3 kernels automatically from data to recognize faces, defects, or medical scans.",
                steps: ["Remember OpenCV reads BGR by default—convert to RGB with cv2.cvtColor.", "Apply GaussianBlur before Canny edge detection to reduce noise.", "Use Conv2D + MaxPool2D in deep vision models."],
                syntax: "edges = cv2.Canny(cv2.GaussianBlur(gray, (5,5), 0), 50, 150)",
                examples: [{
                    title: "Manual 3x3 Edge Kernel Convolution in NumPy",
                    lang: "Python (NumPy)",
                    code: "import numpy as np\n\nimg = np.array([[10,10,10,90,90],[10,10,10,90,90],[10,10,10,90,90]], dtype=float)\nkernel = np.array([[-1, 0, 1]])  # horizontal edge detector\nedge_map = np.zeros((3, 3))\nfor r in range(3):\n    for c in range(3):\n        edge_map[r, c] = np.sum(img[r, c:c+3] * kernel[0])\nprint(edge_map)",
                    output: "[[  0. 160.   0.]\n [  0. 160.   0.]\n [  0. 160.   0.]]",
                    lineByLine: ["Column 1 spikes to 160 right where pixel brightness jumps from 10 to 90."]
                }],
                useCases: ["Manufacturing defect inspection", "Autonomous driving perception", "OCR document scanning"],
                commonErrors: ["Passing BGR OpenCV images into an RGB-trained neural network without cv2.COLOR_BGR2RGB."],
                bestPractices: ["Normalize pixel values to [0, 1] or ImageNet mean/std before CNN inference."],
                recap: "Vision pipelines treat images as numeric matrices transformed by kernels and CNN layers.",
                practice: "What is the shape of a 128x128 RGB image array?",
                solution: "(128, 128, 3)"
            }],
            practicalTask: { title: "OpenCV Webcam Grayscale & Edges", goal: "Read an image with cv2.imread, convert to grayscale, and save Canny edges.", steps: ["Check img is not None.", "Write output with cv2.imwrite."], expected: "Clean white-on-black edge image." },
            quiz: [{ q: "In what channel order does OpenCV cv2.imread() load color images by default?", options: ["RGB", "BGR", "HSV"], answer: 1, explanation: "OpenCV uses BGR order, unlike Matplotlib/PIL which expect RGB." }]
        }],
        projects: [{
            title: "Document Scanner Perspective & Edge Tool",
            difficulty: "Intermediate",
            description: "Use OpenCV grayscale, Gaussian blur, Canny edges, and adaptive thresholding to sharpen photographed notes.",
            skills: ["OpenCV", "NumPy", "Thresholding"],
            requirements: ["Convert photo to crisp black-and-white scan."],
            setup: "pip install opencv-python numpy",
            plan: ["Load image.", "Blur + Canny.", "Apply cv2.adaptiveThreshold."],
            starterCode: "scan = cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 11, 2)",
            explanation: "Adaptive thresholding handles uneven desk lighting far better than a single global threshold.",
            expectedResult: "Readable scanned document image.",
            extensions: ["Detect largest 4-point contour for auto-crop."]
        }]
    }
});
