// =============================================
// VocabBridge - 港科广学术英语词汇数据库
// =============================================

const VOCAB_DATA = {
    calculus: {
        id: 'calculus',
        name: '微积分',
        nameEn: 'Calculus',
        icon: '∫',
        color: '#4F46E5',
        description: '微积分课程核心词汇 - 极限、导数、积分等',
        words: [
            { word: 'derivative', phonetic: '/dɪˈrɪvətɪv/', definition: '导数，函数在某一点的变化率', example: 'The derivative of f(x) at point x measures the rate of change.', translation: '函数f(x)在x点的导数衡量变化率。', difficulty: 3 },
            { word: 'integral', phonetic: '/ˈɪntɪɡrəl/', definition: '积分，求函数曲线下面积的运算', example: 'The definite integral calculates the area under a curve.', translation: '定积分计算曲线下的面积。', difficulty: 3 },
            { word: 'limit', phonetic: '/ˈlɪmɪt/', definition: '极限，函数值趋近的数值', example: 'The limit of 1/x as x approaches infinity is zero.', translation: '当x趋近无穷时，1/x的极限为零。', difficulty: 2 },
            { word: 'continuity', phonetic: '/ˌkɒntɪˈnjuːəti/', definition: '连续性，函数在其定义域内无间断', example: 'A function is continuous if there are no breaks in its graph.', translation: '如果函数图像没有间断，则该函数是连续的。', difficulty: 2 },
            { word: 'differentiable', phonetic: '/ˌdɪfəˈrenʃəbəl/', definition: '可微的，函数在该点存在导数', example: 'Not all continuous functions are differentiable.', translation: '并非所有连续函数都是可微的。', difficulty: 4 },
            { word: 'antiderivative', phonetic: '/ˌæntidɪˈrɪvətɪv/', definition: '原函数，导数等于给定函数的函数', example: 'Finding the antiderivative is the reverse of differentiation.', translation: '求原函数是微分的逆运算。', difficulty: 4 },
            { word: 'asymptote', phonetic: '/ˈæsɪmptoʊt/', definition: '渐近线，函数曲线无限接近的直线', example: 'The horizontal asymptote of y = 1/x is y = 0.', translation: 'y=1/x的水平渐近线是y=0。', difficulty: 3 },
            { word: 'convergence', phonetic: '/kənˈvɜːrdʒəns/', definition: '收敛，数列或级数趋向于一个确定值', example: 'The series converges to a finite sum.', translation: '该级数收敛于一个有限和。', difficulty: 3 },
            { word: 'divergence', phonetic: '/daɪˈvɜːrdʒəns/', definition: '发散，数列或级数不趋向于有限值', example: 'If the limit does not exist, the sequence diverges.', translation: '如果极限不存在，数列发散。', difficulty: 3 },
            { word: 'inflection', phonetic: '/ɪnˈflekʃən/', definition: '拐点，函数凹凸性发生变化的点', example: 'The second derivative changes sign at an inflection point.', translation: '二阶导数在拐点处变号。', difficulty: 4 },
            { word: 'tangent', phonetic: '/ˈtændʒənt/', definition: '切线，与曲线在某点相切的直线', example: 'The tangent line touches the curve at exactly one point.', translation: '切线恰好在一点与曲线相切。', difficulty: 2 },
            { word: 'concavity', phonetic: '/kɒnˈkævəti/', definition: '凹凸性，描述函数曲线弯曲方向', example: 'A positive second derivative indicates upward concavity.', translation: '正的二阶导数表示向上凹。', difficulty: 4 },
            { word: 'Riemann sum', phonetic: '/ˈriːmɑːn sʌm/', definition: '黎曼和，用矩形面积近似积分的方法', example: 'The Riemann sum approximates the area under a curve.', translation: '黎曼和近似曲线下的面积。', difficulty: 4 },
            { word: 'partial derivative', phonetic: '/ˈpɑːrʃəl dɪˈrɪvətɪv/', definition: '偏导数，多元函数对一个变量的导数', example: 'The partial derivative ∂f/∂x treats y as constant.', translation: '偏导数∂f/∂x将y视为常数。', difficulty: 5 },
            { word: 'Taylor series', phonetic: '/ˈteɪlər ˈsɪriːz/', definition: '泰勒级数，用多项式逼近函数的无穷级数', example: 'The Taylor series expands a function around a point.', translation: '泰勒级数在某点附近展开函数。', difficulty: 5 },
        ]
    },
    linearAlgebra: {
        id: 'linearAlgebra',
        name: '线性代数',
        nameEn: 'Linear Algebra',
        icon: '📐',
        color: '#7C3AED',
        description: '线性代数核心词汇 - 矩阵、向量、特征值等',
        words: [
            { word: 'matrix', phonetic: '/ˈmeɪtrɪks/', definition: '矩阵，按行列排列的矩形数字阵列', example: 'A 2×2 matrix has two rows and two columns.', translation: '一个2×2矩阵有两行两列。', difficulty: 2 },
            { word: 'determinant', phonetic: '/dɪˈtɜːrmɪnənt/', definition: '行列式，方阵的一个标量值', example: 'If the determinant is zero, the matrix is singular.', translation: '如果行列式为零，矩阵是奇异的。', difficulty: 3 },
            { word: 'eigenvalue', phonetic: '/ˈaɪɡənˌvæljuː/', definition: '特征值，线性变换中保持方向的比例因子', example: 'Eigenvalues are the roots of the characteristic polynomial.', translation: '特征值是特征多项式的根。', difficulty: 4 },
            { word: 'eigenvector', phonetic: '/ˈaɪɡənˌvektər/', definition: '特征向量，线性变换中方向不变的非零向量', example: 'An eigenvector maintains its direction after transformation.', translation: '特征向量在变换后保持方向不变。', difficulty: 4 },
            { word: 'orthogonal', phonetic: '/ɔːrˈθɒɡənəl/', definition: '正交的，向量内积为零', example: 'Two vectors are orthogonal if their dot product is zero.', translation: '如果两个向量的点积为零，则它们正交。', difficulty: 3 },
            { word: 'diagonalization', phonetic: '/daɪˌæɡənəlaɪˈzeɪʃən/', definition: '对角化，将矩阵转化为对角矩阵', example: 'Diagonalization simplifies matrix computations significantly.', translation: '对角化大大简化了矩阵计算。', difficulty: 5 },
            { word: 'linear transformation', phonetic: '/ˈlɪniər trænsfərˈmeɪʃən/', definition: '线性变换，保持向量加法和标量乘法的映射', example: 'Rotation is a common linear transformation.', translation: '旋转是一种常见的线性变换。', difficulty: 4 },
            { word: 'basis', phonetic: '/ˈbeɪsɪs/', definition: '基，能张成向量空间的最小向量集合', example: 'The standard basis consists of unit vectors.', translation: '标准基由单位向量组成。', difficulty: 3 },
            { word: 'span', phonetic: '/spæn/', definition: '张成空间，向量所有线性组合的集合', example: 'The span of two vectors forms a plane.', translation: '两个向量的张成空间构成一个平面。', difficulty: 3 },
            { word: 'rank', phonetic: '/ræŋk/', definition: '秩，矩阵中线性无关行/列的最大数目', example: 'The rank indicates the dimension of the column space.', translation: '秩表示列空间的维数。', difficulty: 3 },
            { word: 'inverse', phonetic: '/ˈɪnvɜːrs/', definition: '逆矩阵，乘积为单位矩阵的矩阵', example: 'Only non-singular matrices have an inverse.', translation: '只有非奇异矩阵才有逆矩阵。', difficulty: 2 },
            { word: 'transpose', phonetic: '/trænsˈpoʊz/', definition: '转置，交换矩阵的行和列', example: 'The transpose of an m×n matrix is n×m.', translation: 'm×n矩阵的转置是n×m。', difficulty: 2 },
        ]
    },
    cpp: {
        id: 'cpp',
        name: 'C++ 编程',
        nameEn: 'C++ Programming',
        icon: '💻',
        color: '#059669',
        description: 'C++编程核心词汇 - 指针、类、继承等',
        words: [
            { word: 'pointer', phonetic: '/ˈpɔɪntər/', definition: '指针，存储内存地址的变量', example: 'A pointer stores the memory address of another variable.', translation: '指针存储另一个变量的内存地址。', difficulty: 3 },
            { word: 'inheritance', phonetic: '/ɪnˈherɪtəns/', definition: '继承，子类获得父类属性和方法', example: 'Inheritance allows code reuse and polymorphism.', translation: '继承允许代码复用和多态。', difficulty: 3 },
            { word: 'polymorphism', phonetic: '/ˌpɒlɪˈmɔːrfɪzəm/', definition: '多态，同一接口处理不同数据类型', example: 'Virtual functions enable runtime polymorphism.', translation: '虚函数实现运行时多态。', difficulty: 4 },
            { word: 'encapsulation', phonetic: '/ɪnˌkæpsjuˈleɪʃən/', definition: '封装，将数据和操作绑定在一起隐藏内部实现', example: 'Encapsulation protects data from unauthorized access.', translation: '封装保护数据免受未授权访问。', difficulty: 3 },
            { word: 'constructor', phonetic: '/kənˈstrʌktər/', definition: '构造函数，创建对象时自动调用的特殊方法', example: 'The constructor initializes the object\'s member variables.', translation: '构造函数初始化对象的成员变量。', difficulty: 2 },
            { word: 'destructor', phonetic: '/dɪˈstrʌktər/', definition: '析构函数，销毁对象时自动调用的方法', example: 'The destructor frees resources when an object is destroyed.', translation: '析构函数在对象销毁时释放资源。', difficulty: 3 },
            { word: 'reference', phonetic: '/ˈrefərəns/', definition: '引用，变量的别名', example: 'A reference is an alias for an existing variable.', translation: '引用是已有变量的别名。', difficulty: 2 },
            { word: 'overloading', phonetic: '/ˌoʊvərˈloʊdɪŋ/', definition: '重载，同名函数根据参数不同执行不同操作', example: 'Function overloading provides multiple versions of a function.', translation: '函数重载提供了函数的多个版本。', difficulty: 3 },
            { word: 'template', phonetic: '/ˈtemplɪt/', definition: '模板，泛型编程的基础，参数化类型', example: 'Templates allow writing generic functions and classes.', translation: '模板允许编写泛型函数和类。', difficulty: 3 },
            { word: 'recursion', phonetic: '/rɪˈkɜːrʒən/', definition: '递归，函数调用自身', example: 'Recursion solves problems by breaking them into smaller instances.', translation: '递归通过将问题分解为更小的实例来解决问题。', difficulty: 2 },
            { word: 'iteration', phonetic: '/ˌɪtəˈreɪʃən/', definition: '迭代，重复执行一组指令', example: 'A for loop is a common iteration construct.', translation: 'for循环是一种常见的迭代结构。', difficulty: 2 },
            { word: 'namespace', phonetic: '/ˈneɪmspeɪs/', definition: '命名空间，防止名称冲突的作用域', example: 'The std namespace contains standard library functions.', translation: 'std命名空间包含标准库函数。', difficulty: 2 },
            { word: 'exception', phonetic: '/ɪkˈsepʃən/', definition: '异常，程序运行时的错误情况', example: 'Try-catch blocks handle exceptions gracefully.', translation: 'try-catch块优雅地处理异常。', difficulty: 3 },
            { word: 'compiler', phonetic: '/kəmˈpaɪlər/', definition: '编译器，将源代码翻译为机器码的程序', example: 'The compiler checks syntax and generates executable code.', translation: '编译器检查语法并生成可执行代码。', difficulty: 2 },
        ]
    },
    physics: {
        id: 'physics',
        name: '大学物理',
        nameEn: 'University Physics',
        icon: '⚛️',
        color: '#DC2626',
        description: '大学物理核心词汇 - 力学、电磁学、热学等',
        words: [
            { word: 'velocity', phonetic: '/vəˈlɒsəti/', definition: '速度，位移随时间的变化率（矢量）', example: 'Velocity includes both speed and direction.', translation: '速度包含速率和方向。', difficulty: 2 },
            { word: 'acceleration', phonetic: '/əkˌseləˈreɪʃən/', definition: '加速度，速度随时间的变化率', example: 'Constant acceleration means velocity changes linearly.', translation: '恒定加速度意味着速度线性变化。', difficulty: 2 },
            { word: 'momentum', phonetic: '/moʊˈmentəm/', definition: '动量，质量和速度的乘积', example: 'Momentum is conserved in isolated systems.', translation: '在孤立系统中动量守恒。', difficulty: 2 },
            { word: 'torque', phonetic: '/tɔːrk/', definition: '力矩，使物体绕轴旋转的力', example: 'Torque is the rotational equivalent of force.', translation: '力矩是力的旋转等价量。', difficulty: 3 },
            { word: 'oscillation', phonetic: '/ˌɒsɪˈleɪʃən/', definition: '振动/振荡，周期性往返运动', example: 'A pendulum exhibits simple harmonic oscillation.', translation: '钟摆呈现简谐振动。', difficulty: 3 },
            { word: 'capacitance', phonetic: '/kəˈpæsɪtəns/', definition: '电容，存储电荷的能力', example: 'Capacitance measures the ability to store electric charge.', translation: '电容衡量存储电荷的能力。', difficulty: 3 },
            { word: 'inductance', phonetic: '/ɪnˈdʌktəns/', definition: '电感，阻碍电流变化的特性', example: 'Inductance opposes changes in current flow.', translation: '电感阻碍电流变化。', difficulty: 4 },
            { word: 'entropy', phonetic: '/ˈentrəpi/', definition: '熵，系统无序程度的度量', example: 'The second law states entropy always increases.', translation: '第二定律指出熵总是增加。', difficulty: 3 },
            { word: 'wavelength', phonetic: '/ˈweɪvleŋθ/', definition: '波长，波的两个相邻波峰间的距离', example: 'Red light has a longer wavelength than blue light.', translation: '红光的波长比蓝光长。', difficulty: 2 },
            { word: 'refraction', phonetic: '/rɪˈfrækʃən/', definition: '折射，光从一种介质进入另一种介质时弯曲', example: 'Refraction causes a straw to appear bent in water.', translation: '折射使吸管在水中看起来弯曲。', difficulty: 3 },
            { word: 'superposition', phonetic: '/ˌsuːpərpəˈzɪʃən/', definition: '叠加，多个波的振幅相加', example: 'Quantum superposition allows particles to exist in multiple states.', translation: '量子叠加允许粒子同时存在于多个状态。', difficulty: 4 },
            { word: 'inertia', phonetic: '/ɪˈnɜːrʃə/', definition: '惯性，物体保持运动状态的趋势', example: 'Inertia is proportional to the mass of an object.', translation: '惯性与物体的质量成正比。', difficulty: 2 },
        ]
    },
    academicWriting: {
        id: 'academicWriting',
        name: '学术写作',
        nameEn: 'Academic Writing',
        icon: '✍️',
        color: '#D97706',
        description: '学术英语写作高频词汇 - 论文、论证、引用等',
        words: [
            { word: 'hypothesis', phonetic: '/haɪˈpɒθəsɪs/', definition: '假设，有待验证的命题', example: 'The null hypothesis assumes no significant difference.', translation: '零假设假定没有显著差异。', difficulty: 3 },
            { word: 'methodology', phonetic: '/ˌmeθəˈdɒlədʒi/', definition: '方法论，研究方法的系统框架', example: 'The methodology section describes the research approach.', translation: '方法论部分描述研究方法。', difficulty: 4 },
            { word: 'empirical', phonetic: '/ɪmˈpɪrɪkəl/', definition: '经验主义的，基于观察和实验的', example: 'Empirical evidence supports the theoretical model.', translation: '经验证据支持该理论模型。', difficulty: 4 },
            { word: 'paradigm', phonetic: '/ˈpærədaɪm/', definition: '范式，理论框架或思维模式', example: 'A paradigm shift changes the fundamental approach.', translation: '范式转移改变了基本方法。', difficulty: 4 },
            { word: 'synthesis', phonetic: '/ˈsɪnθəsɪs/', definition: '综合，将不同观点整合为整体', example: 'The literature review provides a synthesis of existing research.', translation: '文献综述提供了现有研究的综合。', difficulty: 3 },
            { word: 'correlation', phonetic: '/ˌkɒrəˈleɪʃən/', definition: '相关性，两个变量之间的统计关系', example: 'Correlation does not imply causation.', translation: '相关性不意味着因果关系。', difficulty: 3 },
            { word: 'qualitative', phonetic: '/ˈkwɒlɪtətɪv/', definition: '定性的，描述性质的而非数量的', example: 'Qualitative research explores subjective experiences.', translation: '定性研究探索主观体验。', difficulty: 3 },
            { word: 'quantitative', phonetic: '/ˈkwɒntɪtətɪv/', definition: '定量的，涉及数量和测量的', example: 'Quantitative data can be analyzed statistically.', translation: '定量数据可以进行统计分析。', difficulty: 3 },
            { word: 'abstract', phonetic: '/ˈæbstrækt/', definition: '摘要，论文的简要概述', example: 'The abstract summarizes the key findings of the paper.', translation: '摘要总结了论文的关键发现。', difficulty: 2 },
            { word: 'plagiarism', phonetic: '/ˈpleɪdʒərɪzəm/', definition: '抄袭，未经授权使用他人作品', example: 'Plagiarism is a serious academic offense.', translation: '抄袭是严重的学术违规。', difficulty: 3 },
        ]
    },
    dataScience: {
        id: 'dataScience',
        name: '数据科学导论',
        nameEn: 'Intro to Data Science',
        icon: '📊',
        color: '#0891B2',
        description: '数据科学入门词汇 - 统计、机器学习、数据分析等',
        words: [
            { word: 'algorithm', phonetic: '/ˈælɡərɪðəm/', definition: '算法，解决问题的步骤序列', example: 'Sorting algorithms arrange data in a specific order.', translation: '排序算法按特定顺序排列数据。', difficulty: 2 },
            { word: 'variance', phonetic: '/ˈveriəns/', definition: '方差，数据分散程度的度量', example: 'High variance indicates data points are spread out.', translation: '高方差表明数据点分散。', difficulty: 3 },
            { word: 'regression', phonetic: '/rɪˈɡreʃən/', definition: '回归，预测连续值输出的统计方法', example: 'Linear regression predicts values using a straight line.', translation: '线性回归用直线预测数值。', difficulty: 4 },
            { word: 'classification', phonetic: '/ˌklæsɪfɪˈkeɪʃən/', definition: '分类，将数据归入预定义类别的任务', example: 'Spam detection is a binary classification problem.', translation: '垃圾邮件检测是二分类问题。', difficulty: 3 },
            { word: 'clustering', phonetic: '/ˈklʌstərɪŋ/', definition: '聚类，将相似数据点分组的无监督学习', example: 'K-means clustering groups data into k clusters.', translation: 'K-means聚类将数据分为k组。', difficulty: 4 },
            { word: 'overfitting', phonetic: '/ˌoʊvərˈfɪtɪŋ/', definition: '过拟合，模型过度适应训练数据', example: 'Overfitting causes poor generalization to new data.', translation: '过拟合导致对新数据的泛化能力差。', difficulty: 4 },
            { word: 'normalization', phonetic: '/ˌnɔːrməlaɪˈzeɪʃən/', definition: '归一化，将数据缩放到标准范围', example: 'Normalization scales features to a common range.', translation: '归一化将特征缩放到共同范围。', difficulty: 3 },
            { word: 'outlier', phonetic: '/ˈaʊtlaɪər/', definition: '异常值，与其他数据显著不同的数据点', example: 'Outliers can significantly affect statistical analysis.', translation: '异常值会显著影响统计分析。', difficulty: 3 },
            { word: 'gradient', phonetic: '/ˈɡreɪdiənt/', definition: '梯度，函数变化最快的方向', example: 'Gradient descent optimizes by following the negative gradient.', translation: '梯度下降沿负梯度方向优化。', difficulty: 4 },
            { word: 'probability', phonetic: '/ˌprɒbəˈbɪləti/', definition: '概率，事件发生的可能性度量', example: 'Probability theory underlies many machine learning methods.', translation: '概率论是许多机器学习方法的基础。', difficulty: 2 },
        ]
    }
};

// 成就系统定义
const ACHIEVEMENTS = [
    { id: 'first_word', name: '初出茅庐', desc: '学习第一个单词', icon: '🌱', points: 10, condition: (stats) => stats.totalLearned >= 1 },
    { id: 'ten_words', name: '学海拾贝', desc: '学习10个单词', icon: '📚', points: 30, condition: (stats) => stats.totalLearned >= 10 },
    { id: 'fifty_words', name: '词汇达人', desc: '学习50个单词', icon: '🌟', points: 100, condition: (stats) => stats.totalLearned >= 50 },
    { id: 'hundred_words', name: '百词斩', desc: '学习100个单词', icon: '🏅', points: 250, condition: (stats) => stats.totalLearned >= 100 },
    { id: 'streak_3', name: '三日坚持', desc: '连续学习3天', icon: '🔥', points: 50, condition: (stats) => stats.streak >= 3 },
    { id: 'streak_7', name: '一周达人', desc: '连续学习7天', icon: '💪', points: 150, condition: (stats) => stats.streak >= 7 },
    { id: 'streak_14', name: '学习狂人', desc: '连续学习14天', icon: '🚀', points: 400, condition: (stats) => stats.streak >= 14 },
    { id: 'streak_30', name: '王者风范', desc: '连续学习30天', icon: '👑', points: 1000, condition: (stats) => stats.streak >= 30 },
    { id: 'calc_master', name: '微积分专家', desc: '掌握所有微积分词汇', icon: '∫', points: 200, condition: (stats) => stats.calcMastered >= 14 },
    { id: 'cpp_master', name: '编程高手', desc: '掌握所有C++词汇', icon: '💻', points: 200, condition: (stats) => stats.cppMastered >= 13 },
    { id: 'perfect_match', name: '完美配对', desc: '释义匹配获得满分', icon: '🎯', points: 80, condition: (stats) => stats.perfectMatch >= 1 },
    { id: 'spell_streak_5', name: '拼写能手', desc: '拼写练习连续正确5题', icon: '✍️', points: 100, condition: (stats) => stats.spellStreak >= 5 },
    { id: 'daily_10', name: '日积月累', desc: '单日学习10个单词', icon: '📖', points: 60, condition: (stats) => stats.dailyLearned >= 10 },
    { id: 'all_categories', name: '全面发展', desc: '在4个以上学科学习过', icon: '🎓', points: 150, condition: (stats) => stats.categoriesLearned >= 4 },
];

// 每日任务定义
const DAILY_TASKS = [
    { id: 'learn_5', name: '学习5个新单词', target: 5, reward: 30, icon: '📝' },
    { id: 'learn_10', name: '学习10个新单词', target: 10, reward: 60, icon: '📚' },
    { id: 'review_10', name: '复习10个单词', target: 10, reward: 40, icon: '🔄' },
    { id: 'match_game', name: '完成一局释义匹配', target: 1, reward: 25, icon: '🔗' },
    { id: 'spell_5', name: '拼写练习正确5题', target: 5, reward: 35, icon: '✍️' },
];

// 模拟排行榜
const MOCK_LEADERBOARD = [
    { name: 'Alice Chen', points: 2850 },
    { name: 'Bob Wang', points: 2340 },
    { name: 'Carol Li', points: 1980 },
    { name: 'David Zhang', points: 1650 },
    { name: 'Eve Liu', points: 1320 },
];

// --- Course expansion patch: 8 course directions, 25 terms each ---
(() => {
    const courseDefinitions = {
        physics: { id: 'physics', name: '大学物理', nameEn: 'University Physics', icon: '⚛️', color: '#DC2626', description: '力学、电磁学、热学、光学与现代物理核心词汇', terms: ['velocity','acceleration','momentum','torque','oscillation','capacitance','inductance','entropy','wavelength','refraction','inertia','friction','equilibrium','potential energy','kinetic energy','electric field','magnetic flux','interference','diffraction','quantum','relativity','pressure','buoyancy','resonance','semiconductor'] },
        biology: { id: 'biology', name: '大学生物', nameEn: 'University Biology', icon: '🧬', color: '#16A34A', description: '细胞、遗传、生态、分子生物学常用术语', terms: ['cell','nucleus','mitochondrion','ribosome','membrane','enzyme','protein','DNA','RNA','gene','chromosome','mutation','photosynthesis','respiration','homeostasis','metabolism','evolution','natural selection','ecosystem','biodiversity','immunity','antibody','pathogen','neuron','hormone'] },
        chemistry: { id: 'chemistry', name: '大学化学', nameEn: 'University Chemistry', icon: '🧪', color: '#0891B2', description: '普通化学、有机化学、物理化学基础词汇', terms: ['atom','molecule','ion','covalent bond','ionic bond','oxidation','reduction','equilibrium','catalyst','acid','base','pH','buffer','solvent','solute','concentration','stoichiometry','enthalpy','entropy','Gibbs free energy','orbital','isomer','polymer','titration','precipitate'] },
        cpp: { id: 'cpp', name: 'C++', nameEn: 'C++ Programming', icon: '💻', color: '#059669', description: 'C++语法、面向对象、内存管理与标准库词汇', terms: ['pointer','reference','constructor','destructor','inheritance','polymorphism','encapsulation','template','namespace','exception','overloading','operator','virtual function','abstract class','smart pointer','RAII','iterator','container','lambda expression','header file','compilation','linker','stack memory','heap memory','move semantics'] },
        introCS: { id: 'introCS', name: 'Introduction to Computer Science', nameEn: 'Introduction to Computer Science', icon: '🖥️', color: '#2563EB', description: '计算机科学导论、计算思维、系统基础词汇', terms: ['algorithm','abstraction','binary','bit','byte','CPU','memory','operating system','compiler','interpreter','variable','function','loop','condition','recursion','data type','database','network','protocol','encryption','debugging','complexity','interface','source code','machine code'] },
        calculus: { id: 'calculus', name: '微积分', nameEn: 'Calculus', icon: '∫', color: '#4F46E5', description: '极限、导数、积分、级数与多元微积分词汇', terms: ['limit','derivative','integral','continuity','differentiable','antiderivative','asymptote','convergence','divergence','inflection point','tangent line','concavity','Riemann sum','partial derivative','Taylor series','chain rule','product rule','quotient rule','improper integral','gradient','critical point','local maximum','local minimum','differential equation','Jacobian'] },
        linearAlgebra: { id: 'linearAlgebra', name: '线性代数', nameEn: 'Linear Algebra', icon: '📐', color: '#7C3AED', description: '矩阵、向量空间、特征值与线性变换词汇', terms: ['matrix','vector','determinant','eigenvalue','eigenvector','orthogonal','basis','span','rank','inverse','transpose','linear transformation','diagonalization','null space','column space','row reduction','Gaussian elimination','inner product','norm','projection','linear independence','subspace','orthonormal','singular matrix','least squares'] },
        dataStructuresAlgorithms: { id: 'dataStructuresAlgorithms', name: 'Data Structure and Algorithm Design', nameEn: 'Data Structure and Algorithm Design', icon: '🧩', color: '#D97706', description: '数据结构、算法设计、复杂度分析核心词汇', terms: ['array','linked list','stack','queue','deque','tree','binary tree','heap','hash table','graph','vertex','edge','traversal','breadth-first search','depth-first search','sorting','binary search','dynamic programming','greedy algorithm','divide and conquer','recurrence','time complexity','space complexity','Big O notation','invariant'] },
    };

    const explain = (term, course) => `${term}，${course.name}课程中的核心专业词汇`;
    const example = (term, course) => `Students often use ${term} when solving problems in ${course.nameEn}.`;
    const translation = (term, course) => `在${course.nameEn}课程中，${term}是需要熟练掌握的专业词汇。`;
    const buildWord = (term, course, existing) => existing || {
        word: term,
        phonetic: '',
        definition: explain(term, course),
        example: example(term, course),
        translation: translation(term, course),
        difficulty: term.length > 14 ? 4 : term.includes(' ') ? 3 : 2,
    };

    const existing = { ...VOCAB_DATA };
    Object.keys(VOCAB_DATA).forEach(key => delete VOCAB_DATA[key]);

    ['physics','biology','chemistry','cpp','introCS','calculus','linearAlgebra','dataStructuresAlgorithms'].forEach(id => {
        const course = courseDefinitions[id];
        const previous = existing[id] || {};
        const previousWords = new Map((previous.words || []).map(word => [word.word.toLowerCase(), word]));
        VOCAB_DATA[id] = {
            id,
            name: course.name,
            nameEn: course.nameEn,
            icon: course.icon,
            color: course.color,
            description: course.description,
            words: course.terms.map(term => buildWord(term, course, previousWords.get(term.toLowerCase()))),
        };
    });

    ACHIEVEMENTS.push(
        { id: 'physics_master', name: '物理通关', desc: '掌握20个以上大学物理词汇', icon: '⚛️', points: 200, condition: (stats) => stats.physicsMastered >= 20 },
        { id: 'two_hundred_words', name: '课程词库探索者', desc: '学习200个课程词汇', icon: '🧭', points: 400, condition: (stats) => stats.totalLearned >= 200 }
    );
})();
