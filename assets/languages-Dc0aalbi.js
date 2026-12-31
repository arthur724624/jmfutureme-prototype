const i=new Map(`
Help Centre|Pusat Bantuan|帮助中心
25% lower purchase and other costs, including any deposit|Harga, deposit dan kos lain 25% lebih rendah|购买价、首付和其他成本降低 25%
25% lower transition costs at the same pay|Kos peralihan 25% lebih rendah dengan gaji sama|薪资不变，过渡开销降低 25%
25% lower start-up and operating costs at the same sales|Kos permulaan dan operasi 25% lebih rendah dengan jualan sama|销售额不变，启动与运营成本降低 25%
25% less spent on the wedding and extra monthly costs|Kos majlis dan tambahan bulanan 25% lebih rendah|婚礼和新增月度开支减少 25%
25% less spent on initial purchases and care|Kos pembelian awal dan penjagaan 25% lebih rendah|初期采购和照护成本减少 25%
25% lower fees and study costs for the same course length|Yuran dan perbelanjaan belajar 25% lebih rendah bagi tempoh sama|就读时间不变，学费与学习成本降低 25%
25% lower bill and aftercare costs for the same duration|Bil dan kos susulan 25% lebih rendah bagi tempoh sama|期限不变，账单和后续护理费降低 25%
25% larger raise|Kenaikan gaji 25% lebih besar|加薪幅度增加 25%
25% shorter interruption, rounded down to at least a month|Gangguan 25% lebih singkat, minimum sebulan|中断期缩短 25%，向下取整，至少一个月
25% smaller spending cut|Pengurangan belanja lebih kecil sebanyak 25%|削减支出的幅度减少 25%
Work up to 3 more years|Bekerja sehingga 3 tahun lagi|最多延长工作 3 年
No income recorded|Tiada pendapatan direkod|未记录收入
Savings rate ÷ 20% × 20. No income earns zero.|Kadar simpanan ÷ 20% × 20. Tiada pendapatan mendapat sifar.|储蓄率 ÷ 20% × 20。零收入计零分。
20 × (1 − repayment share ÷ 50%). Debt or repayments with no income earn zero.|20 × (1 − bahagian bayaran ÷ 50%). Hutang atau bayaran tanpa pendapatan mendapat sifar.|20 ×（1 − 还款占比 ÷ 50%）。有欠款或还款但无收入计零分。
Months of total expenses covered by savings ÷ 6 × 20. No spending data earns zero.|Bulan belanja diliputi simpanan ÷ 6 × 20. Tiada rekod mendapat sifar.|储蓄能覆盖的开支月数 ÷ 6 × 20。无开支数据计零分。
15 × share of active category limits met. No budgets earn zero.|15 × bahagian had bajet yang dipatuhi. Tiada bajet mendapat sifar.|15 × 遵守上限的预算占比。未设预算计零分。
Monthly surplus ÷ RM1,000 × 15. A deficit earns zero.|Lebihan bulanan ÷ RM1,000 × 15. Defisit mendapat sifar.|每月结余 ÷ RM1,000 × 15。赤字计零分。
10 × mean completion fraction. Each goal counts equally. No goals earn zero.|10 × purata pencapaian. Pemberat sama bagi semua matlamat. Tiada matlamat mendapat sifar.|10 × 目标平均完成比例。各目标权重相同。没有目标计零分。
Record take-home income to measure the savings rate.|Rekod gaji bersih untuk mengukur kadar simpanan.|记录到手收入以测算储蓄率。
Your savings rate meets the model target. Allocate the surplus to a goal.|Sasaran simpanan tercapai. Agihkan lebihan kepada matlamat.|已达到模型储蓄目标，可将结余分配给储蓄计划。
No repayments recorded. Compare monthly costs before taking on debt.|Tiada rekod bayaran. Bandingkan kos sebelum meminjam.|未记录还款。借款前请比较每月成本。
No expenses recorded|Tiada rekod belanja|没有开销记录
Add expenses to estimate coverage.|Tambah belanja untuk anggaran perlindungan.|记录开销以计算储备期。
Review your reserve when monthly costs change.|Semak simpanan apabila kos berubah.|月支出变化时请检查储备。
No active budgets|Tiada bajet aktif|没有生效的预算
over budget. Review its transactions first.|melebihi bajet. Semak transaksi dahulu.|超出预算。请先检查相应交易。
Spending is within each active limit. Check categories without a budget.|Belanja dalam had. Semak kategori tanpa bajet.|各项开支均在限额内。请检查未设预算的类别。
Set a limit for a recurring expense to start tracking usage.|Tetapkan had bagi belanja berulang.|为常规支出设置限额，开始追踪用量。
Test how much of the surplus remains in a lower-income month.|Uji lebihan apabila pendapatan rendah.|模拟收入较低时的每月结余。
No goals recorded|Tiada matlamat|未记录目标
Create a target and set a monthly amount.|Tetapkan matlamat dan amaun bulanan.|创建目标并设定每月金额。
All targets are funded. Review any new goals.|Semua matlamat dibiayai. Semak matlamat baharu.|已为所有目标备足资金，可以查看新目标。
per month.|sebulan.|每月。
goals|matlamat|个目标
goal|matlamat|个目标
Add a full month of income and spending before relying on this estimate.|Tambah rekod sebulan penuh untuk anggaran ini.|请补充完整一个月的收入和开销后再参考此估算。
Less than three months of expenses would remain.|Baki kurang tiga bulan belanja.|剩余资金不足三个月开销。
The purchase leaves at least three months of expenses and protects your current goal allocations in this estimate.|Anggaran berbaki sekurang-kurangnya tiga bulan belanja dan melindungi peruntukan matlamat.|预计剩余资金至少能覆盖三个月开销，且保留现有目标资金。
Import spending to estimate a waiting period.|Import belanja untuk anggaran tempoh menunggu.|导入开销以估算等待期。
Paying cash today would leave three months of expenses and cover existing goal allocations.|Tunai selepas pembelian menampung tiga bulan belanja dan peruntukan matlamat.|今天付现后仍可覆盖三个月开销及已有目标资金。
The full price exceeds the cash available after protecting goal allocations and three months of expenses throughout this forecast.|Baki tidak cukup sepanjang ramalan setelah mengekalkan dana matlamat dan tiga bulan perbelanjaan.|在预测期内，保留目标资金及三个月开销后，现金都不足以全额支付。
Earliest cash purchase with three months of expenses and existing goal allocations covered · month|Pembelian tunai terawal dengan perlindungan tiga bulan dan matlamat · bulan|覆盖三个月开支与现有目标资金，最早可付现的月份
Balance in month|Baki bulan|余额，月份
Manual +|Manual +|手动余额 +
linked|dipaut|个关联账户
in goals|dalam matlamat|目标储蓄
months with records|bulan direkodkan|个记录月
average income|purata pendapatan|平均收入
payments|bayaran|期还款
Financial wellness|Kesejahteraan kewangan|财务福祉
Instructor overview|Gambaran pengajar|教师总览
Student performance|Prestasi pelajar|学生表现
Wellness trend|Trend kesejahteraan|财务健康趋势
Module completion|Kemajuan modul|模块完成情况
Participating students|Pelajar terlibat|参与学生
Literacy score|Skor celik kewangan|财务素养评分
Exercises completed|Latihan selesai|已完成练习
Learning progress|Kemajuan pembelajaran|学习进度
Employee participation|Penyertaan pekerja|员工参与
Programme engagement|Penglibatan program|项目参与率
Education attendance|Kehadiran pendidikan|培训出勤率
Budget basics|Asas bajet|预算基础
Compound growth|Pertumbuhan kompaun|复利增长
Car loan simulation|Simulasi pinjaman kereta|车贷模拟
First home exercise|Latihan rumah pertama|首套房练习
Budget workshop|Bengkel bajet|预算工作坊
Coaching sessions|Sesi bimbingan|辅导课程
Savings challenge|Cabaran simpanan|储蓄挑战
Debt management|Pengurusan hutang|债务管理
Feel more confident|Lebih yakin|更有信心
Can manage unexpected costs|Mampu menampung kos luar jangka|可以管理意外开支
Would recommend the programme|Mengesyorkan program|愿意推荐项目
Score|Skor|评分
Maintain your score|Kekalkan skor|保持分数
Review goals|Semak matlamat|查看目标
Check repayments|Semak bayaran|检查还款
Compare decisions|Banding keputusan|比较决策
Manage goals|Urus matlamat|管理目标
Review spending|Semak belanja|检查消费
Review budgets|Semak bajet|检查预算
Test income changes|Cuba perubahan pendapatan|测试收入变化
Yr|Thn|年
Now|Kini|现在
Cancel subscription|Batal langganan|取消订阅
Choose plan|Pilih pelan|选择方案
Overall satisfaction (CSAT)|Kepuasan keseluruhan (CSAT)|总体满意度 (CSAT)
Ease of use|Kemudahan penggunaan|易用性
Simulation usefulness|Kegunaan simulasi|模拟实用性
Privacy confidence|Keyakinan privasi|隐私保护信心
Renewal likelihood|Kemungkinan pembaharuan|续订意愿
Show full timeline|Garis masa penuh|显示完整时间轴
Zoom to 10 years|Fokus 10 tahun|聚焦十年
Before retirement|Sebelum persaraan|退休前
Savings less debt|Simpanan tolak hutang|储蓄减债务
Remaining debt|Baki hutang|剩余债务
Principal outstanding|Baki prinsipal|未偿本金
Another|Tambahan|再存
Your cash reserve covers six months. Explore your next goal.|Simpanan meliputi enam bulan. Terokai matlamat seterusnya.|现金储备能覆盖六个月开支，可以规划下个目标。
Additional fees|Fi tambahan|额外费用
Loan principal|Prinsipal pinjaman|贷款本金
Monthly loan repayment|Bayaran bulanan pinjaman|每月还款
Total borrowing cost (interest)|Jumlah faedah|利息总额
Total repayments|Jumlah bayaran|总还款
Running costs per month|Kos operasi bulanan|每月使用成本
Total monthly ownership cost|Jumlah kos pemilikan bulanan|每月持有总成本
Net monthly cost after rent replaced|Kos bersih selepas sewa|扣除房租后月净成本
Disposable / month|Baki sebulan|每月可支配
Initial savings|Simpanan awal|初始储蓄
After upfront costs|Selepas kos awal|扣除前期支出后
Account disconnected|Akaun diputuskan|已断开账户
Transaction saved|Transaksi disimpan|交易已保存
Transaction removed|Transaksi dibuang|交易已移除
Demo connected · 6 transactions added|Demo disambung · 6 transaksi ditambah|已连接演示账户 · 已添加 6 笔交易
Up to date · No duplicate transactions|Terkini · Tiada transaksi berganda|已是最新 · 没有重复交易
Your monthly financial overview is ready.|Gambaran kewangan bulanan tersedia.|你的月度财务总览已就绪。
Notifications are off.|Pemberitahuan dimatikan.|通知已关闭。
Spending exceeds income this month.|Belanja melebihi pendapatan bulan ini.|本月支出超过收入。
Your emergency coverage is below three months.|Simpanan kecemasan kurang tiga bulan.|应急储备不足三个月。
Your aggregate programme report is available.|Laporan program tersedia.|项目汇总报告已生成。
Welcome back|Selamat kembali|欢迎回来
Reset access|Tetap semula akses|重置访问
Create your account|Cipta akaun|创建账户
Simulate reset|Simulasi tetap semula|模拟重置
Continue|Teruskan|继续
About you|Tentang anda|关于你
Your finances|Kewangan anda|你的财务
Your future|Masa depan anda|你的未来
Occupation or course|Pekerjaan atau kursus|职业或专业
Monthly take-home income|Pendapatan bersih bulanan|每月到手收入
Monthly expenses excluding commitments|Belanja bulanan tanpa komitmen|每月开支（不含固定还款）
Savings today|Simpanan hari ini|目前储蓄
Outstanding debt today|Baki hutang semasa|目前债务
Monthly commitment (debt repayment)|Komitmen bulanan (hutang)|每月还款
Monthly commitments (bills)|Komitmen bulanan (bil)|每月固定账单
Goal amount (RM)|Amaun matlamat (RM)|目标金额 (RM)
Open dashboard|Buka papan pemuka|打开总览
My Dashboard|Papan pemuka saya|我的总览
Free to start · No credit card required|Mula percuma · Tanpa kad kredit|免费开始 · 无需信用卡
Signed in as|Log masuk sebagai|已登录为
Name|Nama|姓名
Role|Peranan|角色
Savings balance (RM)|Baki simpanan (RM)|储蓄余额 (RM)
Outstanding debt (RM)|Baki hutang (RM)|未还债务 (RM)
Explore age|Pilih umur|查看年龄
Contribution (RM)|Caruman (RM)|存入金额 (RM)
Target (RM)|Sasaran (RM)|目标 (RM)
Allocated savings (RM)|Simpanan diperuntukkan (RM)|已分配储蓄 (RM)
Planned monthly savings (RM)|Simpanan dirancang sebulan (RM)|计划月储蓄 (RM)
Edit goal|Sunting matlamat|编辑目标
A · Current|A · Semasa|A · 当前
B · Decision|B · Keputusan|B · 决策
C · Alternative|C · Alternatif|C · 替代
Free|Percuma|免费版
Premium Monthly|Premium Bulanan|高级月付版
Premium Annual|Premium Tahunan|高级年付版
month|bulan|月
institution / year|institusi / tahun|机构 / 年
Money tracker, goals and basic projections|Rekod wang, matlamat dan unjuran asas|收支跟踪、目标和基础预测
All simulations, timeline and coach|Semua simulasi, garis masa dan jurulatih|所有模拟、时间轴和顾问
All Premium features · save RM19.80 a year|Semua ciri Premium · Jimat RM19.80 setahun|所有高级功能 · 每年省 RM19.80
Multiple income streams and flexible budgets|Pelbagai sumber pendapatan dan bajet fleksibel|多种收入来源和灵活预算
Participation and wellness reporting|Laporan penyertaan dan kesejahteraan|参与度与财务健康报告
Starter plus programme and survey insights|Starter dengan analisis program dan tinjauan|基础版加项目与问卷分析
Professional plus multi-team reporting|Professional dengan laporan pelbagai pasukan|专业版加多团队报告
Learning modules and instructor analytics|Modul pembelajaran dan analisis pengajar|学习模块和教师分析
How does the simulator work?|Bagaimana simulator berfungsi?|模拟器如何运作？
Change your income, costs or loan terms to compare estimated future balances. The preview above starts with RM20,000, compounds monthly and illustrates uneven savings during each year.|Ubah pendapatan, kos atau pinjaman dan bandingkan baki. Contoh bermula dengan RM20,000 dan kompaun bulanan serta simpanan berubah-ubah.|调整收入、成本和贷款条件，比较预计余额。预览从 RM20,000 开始，按月复利，年内储蓄存在波动。
Can I use FutureMe without registering?|Bolehkah saya mencuba tanpa mendaftar?|可以免注册使用吗？
Yes. Try Demo opens Alex Tan’s dashboard. Switch profiles to explore student, freelance, employer and university views.|Ya. Cuba Demo membuka profil Alex Tan. Tukar profil untuk melihat paparan pelajar, pekerja bebas, majikan dan universiti.|可以。体验演示会打开 Alex Tan 的总览。切换用户可查看学生、自由职业、雇主或大学视图。
Where is my information stored?|Di mana data disimpan?|资料存放在哪里？
This prototype stores your information in this browser on this device. Please use fictional data only.|Data disimpan dalam pelayar peranti ini. Gunakan data rekaan sahaja.|原型将资料存放在本机浏览器，请仅使用虚构资料。
Is this financial advice?|Adakah ini nasihat kewangan?|这是财务建议吗？
No. These are educational estimates using your assumptions. Returns and future outcomes are not guaranteed.|Tidak. Ini anggaran pendidikan berdasarkan andaian anda. Pulangan dan hasil tidak dijamin.|这些是使用你提供的假设所作的教学估算，回报及结果没有保证。
Within plan|Dalam rancangan|符合计划
Review|Semak|需检查
Funding gap|Jurang dana|资金缺口
More information needed|Maklumat tambahan diperlukan|需要更多信息
Compare purchase options|Banding pilihan|比较购买方案
Use these inputs in simulator|Guna dalam simulator|带入模拟器
Open simulator|Buka simulator|打开模拟器
Review savings goals|Semak matlamat|检查储蓄目标
See the score breakdown|Lihat butiran skor|查看评分明细
Start-up cost|Kos permulaan|创业启动资金
Additional monthly sales|Jualan bulanan tambahan|每月新增销售额
Operating costs|Kos operasi|运营成本
Wedding costs|Kos perkahwinan|婚礼支出
Extra monthly costs|Kos tambahan bulanan|每月额外开支
Initial purchases|Pembelian awal|初始采购
Monthly care|Penjagaan bulanan|每月照护
Course fees|Yuran kursus|学费
Monthly study costs|Kos pengajian bulanan|每月学习支出
Course length|Tempoh kursus|课程时长
Monthly expense cut|Pengurangan belanja bulanan|月开支削减
Medical bill|Bil perubatan|医疗账单
Monthly aftercare costs|Kos susulan bulanan|每月后续护理费
Features|Ciri|功能
Pricing|Harga|价格
FAQ|Soalan lazim|常见问题
Log in|Log masuk|登录
Get Started|Mula|开始使用
Get Started →|Mula →|开始使用 →
Dashboard|Papan pemuka|总览
Savings projection|Unjuran simpanan|储蓄预测
Projection period|Tempoh unjuran|预测期限
year|tahun|年
in|dalam|于
Estimate · RM20,000 starting balance · 5% annual return|Anggaran · Baki awal RM20,000 · Pulangan tahunan 5%|估算 · 初始余额 RM20,000 · 年回报率 5%
Menu|Menu|菜单
AI-powered financial planning|Perancangan kewangan dengan AI|AI 财务规划
See Your|Lihat|看见你的
Financial Future|Masa Depan Kewangan|财务未来
Before You Decide.|Sebelum Memilih.|再做决定。
Simulate life decisions, compare scenarios, and see how your choices today shape your wealth tomorrow.|Simulasikan keputusan hidup dan bandingkan kesannya terhadap kekayaan masa depan.|模拟人生决策，比较不同选择如何影响你未来的财富。
Try Demo|Cuba Demo|体验演示
Choose your plan|Pilih pelan anda|选择你的方案
All features are open to explore in this demo. No real payments.|Semua ciri boleh dicuba tanpa bayaran sebenar.|演示开放所有功能，不会实际收费。
Frequently asked questions|Soalan lazim|常见问题
Compare a new car, a career move or a first home with your current plan.|Bandingkan kereta baharu, kerja baharu atau rumah pertama dengan pelan semasa.|比较买车、换工作或购买首套房与现有计划的差异。
Explore your savings, debt and net worth at every age, through retirement.|Terokai simpanan, hutang dan nilai bersih sehingga persaraan.|查看每个年龄段的储蓄、债务和净资产，直至退休。
Ask a question about your money and get a personalised, simulated response.|Tanya tentang wang anda dan dapatkan jawapan simulasi peribadi.|提出财务问题，获取个性化模拟答复。
Simulated access on this browser. Use fictional details. Any 6+ character demo password works and is never saved.|Akses simulasi dalam pelayar ini. Gunakan butiran rekaan. Kata laluan demo minimum 6 aksara tidak disimpan.|本浏览器模拟登录。请使用虚构信息，演示密码至少 6 位且不会保存。
Demo password|Kata laluan demo|演示密码
Register|Daftar|注册
Forgot password?|Terlupa kata laluan?|忘记密码？
Back to login|Kembali ke log masuk|返回登录
Explore a demo|Terokai demo|体验演示
Step|Langkah|步骤
of 3|daripada 3|/ 3
Employment status|Status pekerjaan|就业状态
In RM. These amounts become this month’s opening entries.|Dalam RM. Amaun ini direkodkan untuk bulan semasa.|单位为 RM。金额将记为本月初始交易。
First financial goal|Matlamat kewangan pertama|第一个财务目标
Back|Kembali|返回
Next|Seterusnya|下一步
Email|E-mel|电子邮箱
Full name|Nama penuh|姓名
Occupation|Pekerjaan|职业
Location|Lokasi|地点
Employed|Bekerja|在职
Student|Pelajar|学生
Self-employed|Bekerja sendiri|自雇
Unemployed|Tidak bekerja|待业
Retired|Bersara|退休
Current plan · FutureMe|Pelan semasa · FutureMe|当前方案 · FutureMe
. All features remain available in this prototype.|. Semua ciri tersedia dalam prototaip ini.|。此演示开放所有功能。
Per|Setiap|每
Active|Aktif|使用中
Simulated checkout|Pembayaran simulasi|模拟结账
per|setiap|每
. This replaces your current plan. No payment is collected.|. Pelan semasa akan diganti tanpa bayaran.|。将替换已有方案，不收取费用。
Confirm change|Sahkan perubahan|确认修改
Local demo survey · Rate 1 (very low) to 5 (very high).|Tinjauan demo · Beri skor 1 (rendah) hingga 5 (tinggi).|本地演示问卷 · 评分从 1（很低）到 5（很高）。
Suggestions|Cadangan|建议
Submit feedback|Hantar maklum balas|提交反馈
saved responses|jawapan disimpan|条已保存的反馈
Profile|Profil|个人资料
Monthly income|Pendapatan bulanan|每月收入
· expenses|· perbelanjaan|· 开支
Edit transactions|Sunting transaksi|编辑交易
Save profile|Simpan profil|保存资料
Profile restored|Profil dipulihkan|档案已恢复
No transactions this month.|Tiada transaksi bulan ini.|本月没有交易。
No transactions yet.|Belum ada transaksi.|还没有交易。
Preferences|Keutamaan|偏好设置
Dark mode|Mod gelap|深色模式
In-app notifications|Pemberitahuan dalam aplikasi|应用内通知
Blur key figures and charts|Kaburkan angka dan carta|模糊显示重要数字及图表
Display filter only. Hover to reveal. Demo profiles and responses are stored without encryption in this browser. Use fictional information.|Penapis paparan sahaja. Halakan tetikus untuk melihat. Data dan jawapan disimpan tanpa penyulitan. Gunakan maklumat rekaan.|仅影响显示，悬停可见。浏览器未加密保存演示资料和反馈，请使用虚构信息。
Export my data|Eksport data saya|导出我的数据
Reset demo data|Tetapkan semula demo|重置演示数据
Install FutureMe|Pasang FutureMe|安装 FutureMe
On iPhone, open in Safari and choose Share → Add to Home Screen. On Android, open the browser menu and select Install app or Add to Home screen.|Pada iPhone, pilih Kongsi → Tambah ke Skrin Utama dalam Safari. Pada Android, pilih Pasang aplikasi atau Tambah ke skrin utama daripada menu pelayar.|在 iPhone 上用 Safari 打开并选择分享 → 添加到主屏幕。在安卓浏览器菜单选择安装应用或添加到主屏幕。
Open the HTTPS production version online once to cache the app. Your demo data stays on this device.|Buka versi HTTPS sekali untuk simpanan luar talian. Data demo kekal pada peranti ini.|在线打开一次 HTTPS 正式版以缓存应用。演示数据保留在本机。
Toggle sidebar|Togol bar sisi|切换侧栏
Toggle theme|Tukar tema|切换主题
Notifications|Pemberitahuan|通知
Switch profile|Tukar profil|切换用户
FutureMe · JM Finova Technologies · Educational estimates only. Outcomes are uncertain. No financial advice.|FutureMe · JM Finova Technologies · Anggaran pendidikan sahaja. Hasil tidak pasti. Tiada nasihat kewangan.|FutureMe · JM Finova Technologies · 仅用于教育估算。结果存在不确定性，不构成财务建议。
Add transaction|Tambah transaksi|添加交易
Simulator|Simulator|模拟器
Close|Tutup|关闭
Wellness|Kesejahteraan|财务福祉
Learning|Pembelajaran|学习
No matching transactions.|Tiada transaksi sepadan.|没有符合条件的交易。
Hello,|Hai,|你好，
Connect accounts|Sambung akaun|连接账户
Check a purchase →|Semak pembelian →|评估购买 →
Overview month|Bulan paparan|总览月份
Future projection|Unjuran masa depan|未来预测
Simulate →|Simulasi →|模拟 →
Assumptions|Andaian|假设
View score|Lihat skor|查看评分
months of expenses covered by savings.|bulan perbelanjaan ditampung oleh simpanan.|个月的开销可由储蓄覆盖。
Monthly spending|Belanja bulanan|每月消费
debt|hutang|债务
No expenses this month.|Tiada perbelanjaan bulan ini.|本月没有开支。
Goals|Matlamat|目标
Manage|Urus|管理
Create your first goal.|Cipta matlamat pertama.|创建第一个目标。
of|daripada|/
Recent transactions|Transaksi terkini|最近交易
View all|Lihat semua|全部
Score month|Bulan skor|评分月份
Illustrative educational score for|Contoh skor pendidikan bagi|教学评分月份
. Each result is bounded by zero and its maximum, then rounded to the nearest point. The six results add up to 100 possible points. Goal progress uses current allocations.|. Setiap skor dihadkan antara sifar dan maksimum, kemudian dibundarkan. Enam faktor berjumlah 100 mata. Kemajuan matlamat menggunakan peruntukan semasa.|。各项分数限制在零与上限之间并四舍五入，六项合计满分 100 分。目标进度采用当前分配。
Total savings|Jumlah simpanan|总储蓄
Monthly expenses|Perbelanjaan bulanan|每月开支
Remaining balance|Baki selebihnya|剩余金额
Savings rate|Kadar simpanan|储蓄率
Emergency fund|Dana kecemasan|应急基金
Debt burden|Beban hutang|债务负担
Budget management|Pengurusan bajet|预算管理
Goal progress|Kemajuan matlamat|目标进度
Monthly cash flow|Aliran tunai bulanan|每月现金流
Import CSV|Import CSV|导入 CSV
Connect demo|Sambung demo|连接演示账户
Simulated connections and local CSV / XLSX files only. FutureMe never asks for bank logins. Use fictional or anonymised data.|Sambungan simulasi dan CSV / XLSX tempatan sahaja. FutureMe tidak meminta log masuk bank. Gunakan data rekaan atau tanpa identiti.|仅支持模拟连接与本地 CSV / XLSX。FutureMe 不索取银行登录信息。请使用虚构或匿名数据。
Your balances|Baki anda|账户余额
Transactions →|Transaksi →|交易记录 →
Manual balance|Baki manual|手动余额
Original savings and unlinked entries|Simpanan asal dan rekod tidak dipaut|原始储蓄和未关联交易
Connect a sample bank or e-wallet to bring in six months of spending. You can also import transactions from a CSV / XLSX statement.|Sambung bank atau e-dompet contoh untuk memuatkan enam bulan belanja atau import penyata CSV / XLSX.|连接示例银行或电子钱包，载入六个月消费。也可导入 CSV / XLSX 账单。
· Updated|· Dikemas kini|· 更新于
View entries|Lihat rekod|查看交易
Simulate payment|Simulasi bayaran|模拟付款
Sync demo|Segerakkan demo|同步演示数据
Add CSV|Tambah CSV|添加 CSV
Disconnect|Putuskan sambungan|断开连接
Spending habits|Tabiat belanja|消费习惯
Spending history|Sejarah belanja|消费历史
3 months|3 bulan|3 个月
6 months|6 bulan|6 个月
Monthly averages from|Purata bulanan bagi|月平均值来自
months with records, including this month when available. Internal transfers are excluded.|bulan yang direkodkan termasuk bulan ini jika ada. Pindahan dalaman dikecualikan.|个有记录的月份，包括有记录的本月。内部转账已排除。
No spending recorded for this period.|Tiada belanja bagi tempoh ini.|这段时间没有消费记录。
Surplus uses average living costs and current debt payments, capped at the debt balance. Check automatic categories in Transactions.|Lebihan menggunakan kos sara hidup purata dan bayaran hutang semasa setakat baki hutang. Semak kategori automatik dalam Transaksi.|结余按平均生活费和当期还款估算，还款不超过剩余债务。请在交易记录核对自动分类。
Connect a demo account|Sambung akaun demo|连接演示账户
Bank or e-wallet|Bank atau e-dompet|银行或电子钱包
Six fictional transactions including|Enam transaksi rekaan termasuk|六笔虚构交易，包括
. No bank connection will be made.|. Tiada sambungan bank sebenar.|。不会连接真实银行。
Already included in my savings|Sudah termasuk dalam simpanan saya|已计入我的储蓄
Leave unchecked to add this balance to your existing savings. Sync demo checks for new monthly sample entries.|Biarkan kosong untuk menambah baki kepada simpanan. Segerakkan demo untuk menyemak rekod bulanan baharu.|不勾选则将此余额加入现有储蓄。同步会检查每月新增的示例交易。
Connect and sync|Sambung dan segerak|连接并同步
Simulate a payment|Simulasikan bayaran|模拟一笔付款
Combined balance|Jumlah baki|合计余额
Monthly surplus|Lebihan bulanan|月结余
Average across accounts|Purata semua akaun|跨账户平均值
Includes recorded repayments|Termasuk bayaran hutang|含已记录的还款
After scheduled debt payments|Selepas bayaran hutang|扣除计划还款后
Account|Akaun|账户
Category|Kategori|类别
Essential living expense|Keperluan asas|必要生活支出
Save transaction|Simpan transaksi|保存交易
Delete transaction|Padam transaksi|删除交易
Edit transaction|Sunting transaksi|编辑交易
Accounts & CSV|Akaun & CSV|账户与 CSV
Search|Cari|搜索
Merchant or source|Peniaga atau sumber|商户或来源
All categories|Semua kategori|所有类别
Exact date|Tarikh tepat|指定日期
Filter account|Tapis akaun|筛选账户
All accounts|Semua akaun|所有账户
Monthly budgets ↓|Bajet bulanan ↓|月度预算 ↓
Clear filters|Kosongkan penapis|清除筛选
Filtered totals|Jumlah ditapis|筛选合计
Income|Pendapatan|收入
Expenses|Perbelanjaan|支出
Balance|Baki|余额
Amount (RM)|Amaun (RM)|金额 (RM)
Date|Tarikh|日期
Food and beverages|Makanan dan minuman|餐饮
Transportation|Pengangkutan|交通
Housing|Perumahan|住房
Education|Pendidikan|教育
Entertainment|Hiburan|娱乐
Shopping|Membeli-belah|购物
Healthcare|Kesihatan|医疗
Insurance|Insurans|保险
Utilities|Utiliti|水电通讯
Debt repayments|Bayaran hutang|债务还款
Others|Lain-lain|其他
Transfer in|Pindahan masuk|转入
Transfer out|Pindahan keluar|转出
New goal|Matlamat baharu|新建目标
Complete · Target|Selesai · Sasaran|已完成 · 目标
Target date|Tarikh sasaran|目标日期
Target retirement age|Umur persaraan sasaran|目标退休年龄
Planned per month|Rancangan bulanan|每月计划
Est. completion ·|Anggaran selesai ·|预计完成 ·
Add contribution|Tambah caruman|追加储蓄
Create a goal to track your progress.|Cipta matlamat untuk melihat kemajuan.|创建目标以追踪进度。
available to allocate|boleh diperuntukkan|可分配
Goal template|Templat matlamat|目标模板
Goal name|Nama matlamat|目标名称
Enter a name or choose a template|Masukkan nama atau pilih templat|输入名称或选择模板
Save goal|Simpan matlamat|保存目标
Delete goal|Padam matlamat|删除目标
First car|Kereta pertama|第一辆车
First house|Rumah pertama|首套房
Wedding|Perkahwinan|婚礼
Travel|Perjalanan|旅行
Retirement|Persaraan|退休
Custom|Tersuai|自定义
Monthly budgets|Bajet bulanan|月度预算
All spending in|Semua belanja dalam|全部开支
Set a category limit to track spending this month.|Tetapkan had kategori untuk memantau belanja bulan ini.|设置类别限额来跟踪本月开支。
Month only|Bulan sahaja|仅本月
Budget category|Kategori bajet|预算类别
Apply to|Digunakan untuk|适用于
Every month|Setiap bulan|每月
only|sahaja|仅限
has|mempunyai|已有
Clear monthly exception|Buang pengecualian bulanan|清除单月例外
Set limit|Tetapkan had|设置限额
Limit in RM|Had dalam RM|限额 (RM)
Import CSV statement|Import penyata CSV|导入 CSV 账单
Processed on this device. Saved transactions are unencrypted in this browser. Remove personal details before importing. Use MYR only.|Diproses pada peranti ini tanpa penyulitan dalam pelayar. Padam maklumat peribadi sebelum import. MYR sahaja.|仅在本机处理，交易未加密保存在此浏览器。请先移除个人信息，仅限马币。
Download sample CSV|Muat turun contoh CSV|下载示例 CSV
Destination|Destinasi|目标账户
New statement account|Akaun penyata baharu|新账单账户
Account nickname|Nama akaun|账户昵称
Closing balance after these entries (RM)|Baki akhir selepas rekod (RM)|交易后期末余额 (RM)
The closing balance includes these entries. Check the box to move this amount from your manual balance instead of adding new money.|Baki akhir termasuk transaksi ini. Tandakan untuk memindahkan amaun daripada baki manual.|期末余额已包含这些交易。勾选后从手动余额转入，避免重复。
Only new transactions change this account’s balance. Import subsequent activity in chronological order.|Hanya transaksi baharu mengubah baki. Import mengikut tarikh.|只有新交易会改变余额。请按时间顺序追加导入。
CSV file|Fail CSV|CSV 文件
Use Date, Description and Amount (negative for purchases), or Debit and Credit columns. Dates can be YYYY-MM-DD or DD/MM/YYYY. Up to 1 MB and 1,000 rows.|Gunakan Date, Description dan Amount (negatif untuk belanja) atau Debit dan Credit. Tarikh YYYY-MM-DD atau DD/MM/YYYY. Had 1 MB dan 1,000 baris.|使用 Date、Description 和 Amount（消费为负数），也可用 Debit 和 Credit 分列。日期格式 YYYY-MM-DD 或 DD/MM/YYYY。上限 1 MB 和 1,000 行。
Reading local file…|Membaca fail…|正在读取本地文件…
selected · Net|dipilih · Bersih|笔已选 · 净额
already imported ·|telah diimport ·|笔已导入 ·
invalid|tidak sah|笔无效
Skipped rows|Baris dilangkau|已跳过的行
Check categories before saving. Mark both sides of transfers between your own accounts. Untick any expenses already recorded manually.|Semak kategori dan tandakan kedua-dua belah pindahan sendiri. Nyahtanda belanja yang telah direkodkan.|保存前核对类别，标记本人账户间转账的双方。取消勾选已手动记录的支出。
Review transactions|Semak transaksi|核对交易
Duplicate|Pendua|重复
Import selected|Import pilihan|导入所选
Manage accounts →|Urus akaun →|管理账户 →
Results ↓|Keputusan ↓|查看结果 ↓
Purchase details|Butiran pembelian|购买详情
Item|Barang|商品
Phone, laptop, holiday…|Telefon, komputer riba, percutian…|手机、电脑、旅行…
Last 3 months|3 bulan lalu|最近 3 个月
Last 6 months|6 bulan lalu|最近 6 个月
Purchase option|Pilihan pembelian|购买方案
Emergency coverage|Perlindungan kecemasan|应急储备
Cost|Kos|成本
How the estimates work|Kaedah anggaran|估算方法
Monthly income and living costs use months with recorded activity, including the current month. Transfers are excluded. Existing repayments use this month’s amount or the historical average until debt is paid off. Pay later uses the same cash price after the chosen wait. No investment gains, new goal contributions, taxes or inflation are assumed.|Purata daripada bulan yang direkod termasuk bulan semasa tanpa pindahan. Hutang dibayar mengikut amaun semasa atau purata sehingga selesai. Harga tunai kekal. Pulangan, caruman baharu, cukai dan inflasi dikecualikan.|按含本月的有记录月份平均收支计算，排除转账。按本月或历史平均还款额还贷至结清。延迟购买价格不变。未计入投资收益、新增目标储蓄、税费和通胀。
The check flags negative cash, then use of goal funds, a negative monthly balance and reserves below three or six months. Reserves include monthly repayments. The waiting estimate uses the larger of three months of costs or existing earmarked funds, since a goal can itself be a reserve.|Semak tunai negatif, dana matlamat, baki negatif dan simpanan bawah tiga atau enam bulan termasuk ansuran. Anggaran menunggu menggunakan nilai lebih tinggi antara kos tiga bulan dan dana matlamat.|依次检查负现金、动用目标资金、月度赤字和低于 3 或 6 个月的储备。储备含还款。目标也可能是应急资金，所以等待期按三个月支出与已分配资金中较高值计算。
Unallocated cash|Tunai bebas|未分配资金
Average spending|Purata belanja|平均消费
Purchase price|Harga belian|购买价格
Wait before buying|Tempoh menunggu|延迟购买
Instalment term|Tempoh ansuran|分期期数
Alternative price|Harga alternatif|替代方案价格
Buy now|Beli sekarang|立即购买
Buy later|Beli kemudian|延后购买
Instalments|Ansuran|分期付款
Cheaper option|Pilihan lebih murah|便宜款
Don’t buy|Jangan beli|不购买
Balance today|Baki hari ini|今日余额
Low reserve|Simpanan rendah|储备不足
Moderate|Sederhana|中等风险
Lower risk|Risiko rendah|风险较低
Insufficient history|Rekod tidak cukup|记录不足
Uses goal funds|Menggunakan dana matlamat|动用目标资金
Cash shortfall|Kekurangan tunai|资金不足
Monthly shortfall|Defisit bulanan|每月赤字
Timeline scenario|Senario garis masa|时间轴方案
A · Current finances|A · Kewangan semasa|A · 当前财务
alternative|alternatif|替代方案
Saved ·|Disimpan ·|已保存 ·
Review simulator inputs →|Semak input simulator →|检查模拟输入 →
Estimated position by age|Anggaran mengikut umur|各年龄财务状况预测
Milestones|Pencapaian|里程碑
Emergency coverage at|Perlindungan pada|应急储备
Six-month reserve|Simpanan enam bulan|六个月储备
Debt free|Bebas hutang|无债务
Milestones show the first qualifying month. Coverage includes debt payments.|Pencapaian menunjukkan bulan pertama yang layak. Perlindungan termasuk hutang.|里程碑显示首次达到目标的月份。储备期计算包含还款。
estimated savings.|anggaran simpanan.|预计储蓄。
Earlier funding gap ·|Kekurangan awal ·|早期缺口 ·
. Review costs before retirement.|. Semak kos sebelum bersara.|。请在退休前检查成本。
Rates and retirement age apply across forecasts. Monthly savings adjusts baseline spending only on this timeline, before the selected decision, until retirement. Spending cannot fall below zero.|Kadar dan umur persaraan digunakan untuk semua unjuran. Simpanan bulanan melaraskan belanja asas pada garis masa ini sehingga persaraan. Belanja minimum sifar.|利率和退休年龄用于所有预测。月储蓄只调整此时间轴内决策前的基础支出，直到退休。支出最低为零。
The selected decision overrides the standard retirement age.|Keputusan ini mengatasi umur persaraan biasa.|此决策覆盖默认退休年龄。
Applied|Digunakan|已应用
to fit your current income and debt.|mengikut pendapatan dan hutang semasa.|以符合目前收入和债务。
Use actual monthly balance|Gunakan baki sebenar|使用实际每月结余
Back to simulator →|Kembali ke simulator →|返回模拟器 →
Decision|Keputusan|决策
yr · Est. savings|tahun · Anggaran simpanan|年 · 预计储蓄
Chart ↓|Carta ↓|图表 ↓
Interest method|Kaedah faedah|计息方式
Flat interest|Kadar rata|固定本金计息
Reducing balance|Baki berkurang|递减余额
Alternative ·|Alternatif ·|替代方案 ·
The selected period ends before the first missed salary.|Tempoh berakhir sebelum gaji pertama terlepas.|预测期在首次停薪前结束。
Savings at retirement|Simpanan persaraan|退休储蓄
Save scenario|Simpan senario|保存方案
View decision on timeline →|Lihat pada garis masa →|在时间轴查看 →
Update|Kemas kini|更新
Ownership costs|Kos pemilikan|持有成本
Saved scenarios|Senario disimpan|已保存的方案
Tick up to three to compare using today's balances and assumptions. Load a decision to edit it or save a copy.|Pilih hingga tiga untuk perbandingan dengan baki semasa. Muatkan untuk menyunting atau menyalin.|最多勾选三项，用当前余额及假设比较。载入后可编辑或另存。
Save a decision to compare it here.|Simpan keputusan untuk perbandingan.|保存方案以在此比较。
Load|Muatkan|载入
A saved decision no longer fits your inputs. Load it to review.|Keputusan tersimpan tidak lagi sesuai. Muatkan untuk semakan.|已保存的决策不符合当前输入，请载入检查。
Compare metric|Bandingkan metrik|比较指标
Savings|Simpanan|储蓄
Net worth|Nilai bersih|净资产
Debt|Hutang|债务
Years|Tahun|年份
yr|tahun|年
mo|bulan|个月
Financial net worth is savings less outstanding loans. Home and car values are excluded.|Nilai bersih ialah simpanan ditolak pinjaman tanpa nilai rumah dan kereta.|金融净资产为储蓄减去未还贷款，不含房产及汽车价值。
Compare all five horizons|Bandingkan lima tempoh|比较全部五个期限
All horizons|Semua tempoh|所有期限
in RM|dalam RM|单位 RM
Scenario|Senario|方案
Estimate assumptions|Andaian anggaran|估算假设
Forecasts start with this month's balances. Salary grows|Unjuran bermula dengan baki bulan ini. Gaji naik|预测从本月余额开始。工资增长
% and non-debt expenses grow|% dan belanja selain hutang naik|%，非债务开支增长
% each year. Positive savings earn|% setahun. Simpanan positif memperoleh|%。正储蓄收益率为
% annually compounded monthly before month-end cash flow. Existing debt has zero assumed interest, with payments capped at the balance. Employment income stops at|% setahun dikompaun bulanan. Hutang sedia ada tanpa faedah dan bayaran terhad kepada baki. Pendapatan berhenti pada|%，月末现金流前按月复利。已有债务假设零利息，还款不超过余额。工资停止年龄为
unless changed.|kecuali diubah.|岁，除非另行修改。
Pay changes grow with salary. Rent replaced is removed before inflation. Other adjustments remain fixed. Annual vehicle costs are divided by 12. Loan interest is flat on original principal or amortised monthly on the outstanding balance. Instalments end at payoff. Emergency coverage divides positive cash by ongoing monthly expenses including repayments. Zero income or zero expenses gives a zero ratio.|Gaji berubah mengikut pertumbuhan. Sewa diganti sebelum inflasi. Pelarasan lain tetap. Kos kereta tahunan dibahagi 12. Faedah rata atau atas baki bulanan. Ansuran tamat selepas selesai. Perlindungan menggunakan tunai positif dibahagi belanja termasuk hutang. Input sifar memberi nisbah sifar.|薪酬随工资增长，替代租金在通胀前剔除，其他调整保持不变。年度车费除以 12。贷款按固定本金或递减余额计息，结清后停供。应急储备期为正现金除以含还款的月支出。零收入或零支出按零比率处理。
Financial net worth equals liquid savings less debt. No asset resale value, deficit interest, tax or pension is included. Negative balances indicate funding gaps. Estimates use unrounded intermediate values.|Nilai bersih ialah tunai ditolak hutang. Nilai jualan aset, faedah defisit, cukai dan pencen dikecualikan. Baki negatif menunjukkan kekurangan. Nilai perantaraan tidak dibundarkan.|金融净资产为现金储蓄减债务。未含资产转售、赤字利息、税款或养老金。负值表示缺口，计算过程保留精度。
Buy a car|Beli kereta|购买汽车
Buy a house|Beli rumah|购买房产
Change jobs|Tukar kerja|换工作
Salary increase|Kenaikan gaji|加薪
Lose employment|Hilang kerja|失业
Start a business|Mulakan perniagaan|创业
Get married|Berkahwin|结婚
Have children|Mempunyai anak|生育
Further education|Sambung belajar|继续深造
Save more|Tambah simpanan|增加储蓄
Medical expenses|Kos perubatan|医疗费用
Early retirement|Bersara awal|提前退休
Car price|Harga kereta|车价
Down payment|Deposit|首付
Loan duration|Tempoh pinjaman|贷款年限
Monthly fuel|Petrol bulanan|每月油费
Annual insurance|Insurans tahunan|年保险费
Monthly maintenance|Penyelenggaraan bulanan|月维修保养费
Annual road tax|Cukai jalan tahunan|年路税
Monthly parking|Parkir bulanan|每月停车费
Monthly tolls|Tol bulanan|每月过路费
Registration and inspection|Pendaftaran dan pemeriksaan|注册及验车费
House price|Harga rumah|房价
Monthly upkeep|Kos penjagaan bulanan|每月维护费
Rent replaced|Sewa diganti|抵扣房租
Legal and stamp fees|Fi guaman dan duti setem|律师费及印花税
Yearly insurance and assessments|Insurans dan taksiran tahunan|年度保险与房产税费
New monthly pay|Gaji bulanan baharu|新月薪
Transition costs|Kos peralihan|过渡期费用
Pay increase|Kenaikan gaji|加薪比例
Duration|Tempoh|持续时间
Monthly support|Bantuan bulanan|每月补助
One-time cost|Kos sekali|一次性开销
Annual return|Pulangan tahunan|年回报率
Inflation|Inflasi|通胀率
Salary growth|Pertumbuhan gaji|工资增长率
Next step|Langkah seterusnya|下一步
Simulated AI prototype · Local rules using your financial inputs. Educational estimates only. Previous replies reflect the data at the time.|Simulasi AI melalui peraturan tempatan berdasarkan input anda. Anggaran pendidikan sahaja. Jawapan lama berdasarkan data ketika itu.|本地规则模拟 AI，根据财务输入进行教学估算。历史答复采用提问时的数据。
Ask the coach|Tanya jurulatih|询问顾问
Ask about your finances…|Tanya tentang kewangan…|询问你的财务问题…
Send|Hantar|发送
Checking your figures…|Menyemak angka…|正在核算…
Clear conversation|Padam perbualan|清空对话
Try asking|Cuba tanya|试着提问
How risk labels work|Maksud label risiko|风险标签含义
A funding gap means projected savings fall below zero. A monthly shortfall means expenses exceed income. Low reserve indicates under three months of expenses. Review indicates less than six months or a budget overrun. Within plan describes this model only.|Jurang dana bermaksud baki negatif. Defisit bulanan bermaksud belanja melebihi pendapatan. Simpanan rendah kurang tiga bulan. Semak jika bawah enam bulan atau melebihi bajet. Hanya untuk model ini.|资金缺口表示预计储蓄为负。月度赤字指支出超过收入。储备不足指低于三个月开支。低于六个月或超预算需要检查。仅适用于本模型。
Can I afford a RM90,000 car?|Mampukah saya membeli kereta RM90,000?|我买得起 RM90,000 的车吗？
How can I save RM50,000?|Bagaimana menyimpan RM50,000?|我怎样才能存到 RM50,000？
What happens if I lose my job?|Apa berlaku jika saya hilang kerja?|如果我失业会怎样？
When can I afford my first house?|Bilakah saya mampu membeli rumah pertama?|何时能买第一套房？
How can I improve my financial health?|Bagaimana meningkatkan kesihatan kewangan?|如何改善财务健康？
What happens if I save an extra RM300 every month?|Jika saya menyimpan RM300 lagi sebulan?|每月多存 RM300 会怎样？
Review my simulator decision|Semak keputusan simulasi saya|评估我的模拟决策
Can I afford a RM5,999 iPhone?|Mampukah saya membeli iPhone RM5,999?|我买得起 RM5,999 的 iPhone 吗？
Compare my parallel lives|Bandingkan kehidupan selari saya|比较我的平行人生
Which city suits my goal?|Bandar mana memenuhi matlamat saya?|哪座城市更适合我的目标？
What is my take-home salary?|Berapakah gaji bersih saya?|我的到手薪水是多少？
Review my BNPL payments|Semak bayaran BNPL saya|检查我的 BNPL 还款
Income date|Tarikh pendapatan|收入日期
Add income|Tambah pendapatan|添加收入
Income history|Sejarah pendapatan|收入记录
Sources this month|Sumber bulan ini|本月来源
Low-income month|Bulan pendapatan rendah|低收入月份
Adjust category budgets|Laraskan bajet kategori|调整类别预算
Reporting period|Tempoh laporan|报告期
Jan – Jun|Jan – Jun|1–6 月
Jul – Dec|Jul – Dis|7–12 月
· Fictional, anonymous aggregates only|· Agregat rekaan tanpa identiti|· 仅虚构的匿名汇总
Download report|Muat turun laporan|下载报告
Instructor notes|Nota pengajar|教师备注
First home exercises have the lowest completion rate. Schedule a deposit comparison activity and review the cohort’s loan estimates next session.|Latihan rumah pertama paling rendah. Jadualkan perbandingan deposit dan semak anggaran pinjaman pada sesi akan datang.|首套房练习完成率最低。建议下次安排首付比较并检查学员贷款估算。
Anonymous survey · agree|Tinjauan tanpa nama · setuju|匿名调查 · 同意
Overview|Gambaran|总览
Transactions|Transaksi|交易记录
Accounts|Akaun|账户
Can I afford it?|Mampukah saya?|我买得起吗？
Savings goals|Matlamat simpanan|储蓄目标
What-If Simulator|Simulator pilihan|决策模拟
My timeline|Garis masa saya|人生时间轴
AI coach|Jurulatih AI|AI 顾问
Financial health|Kesihatan kewangan|财务健康
FutureMe Flex|FutureMe Flex|FutureMe 灵活收入
Subscription|Langganan|订阅
Feedback|Maklum balas|反馈
Settings|Tetapan|设置
Log out|Log keluar|退出登录
Parallel lives|Kehidupan selari|平行人生
City comparison|Perbandingan bandar|城市生活比较
Salary & EPF|Gaji & KWSP|薪资与公积金
Loans & BNPL|Pinjaman & BNPL|贷款与先买后付
Take-home pay|Gaji bersih|到手薪水
Gross salary|Gaji kasar|税前月薪
Monthly balance|Baki bulanan|每月结余
Monthly costs|Kos bulanan|每月开支
Monthly savings|Simpanan bulanan|每月储蓄
Starting balance|Baki awal|初始存款
Age|Umur|年龄
Retirement age|Umur persaraan|退休年龄
Reset|Set semula|重置
Life|Kehidupan|人生
No car|Tanpa kereta|暂不买车
Used car|Kereta terpakai|二手车
New car|Kereta baharu|新车
Job loss|Hilang pekerjaan|突然失业
Pay rise|Kenaikan gaji|加薪
Family emergency|Kecemasan keluarga|家庭紧急支出
Car repair|Pembaikan kereta|汽车维修
Living cost rise|Kos sara hidup naik|生活成本上涨
Early marriage|Berkahwin awal|提前结婚
Hospital bill|Bil hospital|住院费用
Investment loss|Kerugian pelaburan|投资亏损
Annual bonus|Bonus tahunan|年终奖金
Highest savings|Simpanan tertinggi|储蓄最多
Lowest living costs|Kos terendah|生活费最低
Highest take-home pay|Gaji bersih tertinggi|到手薪水最高
Best job loss buffer|Perlindungan kehilangan kerja terbaik|失业缓冲期最长
Rent|Sewa|房租
Food|Makanan|餐饮
Transport|Pengangkutan|交通
Other expenses|Perbelanjaan lain|其他开支
Month|Bulan|月份
months|bulan|个月
years|tahun|年
Year|Tahun|年
Remove|Buang|移除
Edit|Sunting|编辑
Save|Simpan|保存
Delete|Padam|删除
Confirm|Sahkan|确认
Cancel|Batal|取消
Next payment|Bayaran seterusnya|下次还款
Annual interest|Faedah tahunan|年利率
Financial Calendar|Kalendar Kewangan|财务日历
Smart Bank Statement Import|Import Penyata Bank Pintar|智能银行账单导入
See future payments and income by date.|Lihat bayaran dan pendapatan masa depan mengikut tarikh.|按日期查看未来收支。
Review categories and duplicates before importing bank statements.|Semak kategori dan pendua sebelum mengimport penyata bank.|导入银行账单前核对分类和重复记录。
See your cash, investments, EPF and outstanding loans together.|Lihat tunai, pelaburan, KWSP dan baki pinjaman serentak.|一次看清现金、投资、公积金和未还贷款。
Explore the plans in demo mode. No real payments.|Terokai pelan dalam mod demo. Tiada bayaran sebenar.|演示模式下可体验各套餐，不会产生真实扣款。
. Advanced net worth projections require Premium.|. Unjuran nilai bersih lanjutan memerlukan Premium.|。高级净资产预测需要 Premium 套餐。
Net worth tracker|Penjejak nilai bersih|净资产追踪
Ledger net worth|Nilai bersih lejar|账本净值
Cash|Tunai|现金
Bank savings|Simpanan bank|银行储蓄
Current accounts|Akaun semasa|往来账户
Fixed deposits|Deposit tetap|定期存款
EPF / KWSP|KWSP / EPF|公积金 / EPF
Stocks|Saham|股票
Unit trusts|Unit amanah|单位信托
Cryptocurrency|Mata wang kripto|加密货币
Real estate|Hartanah|房地产
Vehicles|Kenderaan|车辆
Vehicle|Kenderaan|车辆
Investments|Pelaburan|投资
Business assets|Aset perniagaan|商业资产
Gold|Emas|黄金
Other assets|Aset lain|其他资产
Housing loan|Pinjaman perumahan|房贷
Car loan|Pinjaman kereta|车贷
Personal loan|Pinjaman peribadi|个人贷款
Credit card|Kad kredit|信用卡
Business loan|Pinjaman perniagaan|商业贷款
Other liabilities|Liabiliti lain|其他负债
Liquid|Cair|流动
Restricted|Terhad|受限制
Non-liquid|Tidak cair|非流动
Interest-free|Tanpa faedah|免息
Flat rate|Kadar rata|固定利率
Fees included|Termasuk fi|费用已计入
Manual savings|Simpanan manual|手动储蓄
Ledger debt|Hutang lejar|账本债务
Add asset|Tambah aset|新增资产
Add liability|Tambah liabiliti|新增负债
Edit asset|Sunting aset|编辑资产
Edit liability|Sunting liabiliti|编辑负债
Use calculator inputs|Guna input kalkulator|使用计算器参数
Asset name|Nama aset|资产名称
Liability name|Nama liabiliti|负债名称
Market value (RM)|Nilai pasaran (RM)|当前市值 (RM)
Outstanding balance (RM)|Baki tertunggak (RM)|未偿余额 (RM)
Purchase value (RM)|Nilai belian (RM)|原始购入价值 (RM)
Original loan (RM)|Pinjaman asal (RM)|原贷款金额 (RM)
Institution|Institusi|机构名称
Lender|Pemberi pinjaman|贷款机构
Liquidity|Kecairan|流动性
Acquisition date|Tarikh pembelian|取得日期
Annual growth (%)|Pertumbuhan tahunan (%)|年增长率 (%)
Interest method|Kaedah faedah|计息方式
Annual interest (%)|Faedah tahunan (%)|年利率 (%)
Monthly repayment (RM)|Bayaran bulanan (RM)|每月还款 (RM)
Remaining months|Baki bulan|剩余月数
Next payment date|Tarikh bayaran seterusnya|下次还款日
Associated asset|Aset berkaitan|关联资产
None|Tiada|无
Already in manual savings|Sudah dalam simpanan manual|已包含在手动储蓄中
Already in ledger debt|Sudah dalam hutang lejar|已包含在账本债务中
Notes|Catatan|备注
Save asset|Simpan aset|保存资产
Save liability|Simpan liabiliti|保存负债
Total assets|Jumlah aset|总资产
Total liabilities|Jumlah liabiliti|总负债
Liquid assets|Aset cair|流动资产
Liquid net worth|Nilai bersih cair|流动净资产
Monthly change|Perubahan bulanan|月度变化
Annual change|Perubahan tahunan|年度变化
No matching snapshot|Tiada rekod sepadan|缺少对比快照
Assets|Aset|资产
Liabilities|Liabiliti|负债
Liability breakdown|Pecahan liabiliti|负债构成
Asset allocation|Agihan aset|资产配置
Debt-to-asset ratio|Nisbah hutang kepada aset|负债资产比
No liabilities recorded|Tiada liabiliti direkodkan|暂无负债记录
No assets recorded|Tiada aset direkodkan|暂无资产记录
Net worth history|Sejarah nilai bersih|净资产历史
Net worth projection|Unjuran nilai bersih|净资产预测
Today’s money|Nilai wang hari ini|按当前购买力
Investment growth (%)|Pertumbuhan pelaburan (%)|投资增长率 (%)
Property appreciation (%)|Peningkatan nilai hartanah (%)|房产升值率 (%)
Vehicle depreciation (%)|Susut nilai kenderaan (%)|车辆折旧率 (%)
Inflation (%)|Inflasi (%)|通胀率 (%)
Monthly savings before repayments (RM)|Simpanan bulanan sebelum bayaran hutang (RM)|还贷前每月储蓄 (RM)
Extra monthly repayment (RM)|Bayaran tambahan bulanan (RM)|每月额外还款 (RM)
Recalculate|Kira semula|重新计算
Try example|Cuba contoh|试用示例
Exit example|Keluar contoh|退出示例
Demo tier|Pelan demo|演示套餐
paid|dibayar|已还
Paid off|Selesai dibayar|已还清
Debt-free estimate|Anggaran selesai|预计还清
Payoff date unavailable|Tarikh selesai belum diketahui|暂无还清日期
Included in ledger|Termasuk dalam lejar|已包含在账本
Last updated|Kemas kini terakhir|更新日期
Review EPF balance|Semak baki KWSP|核对公积金余额
Review in net worth|Semak dalam nilai bersih|在净资产中核对
How these figures work|Cara pengiraan|计算方式与数据来源
Holdings|Pegangan|持有项目
History|Sejarah|历史
Projection|Unjuran|预测
Save snapshot|Simpan rekod|保存快照
Snapshot saved|Rekod disimpan|快照已保存
Saved|Disimpan|已保存
Subscription & BNPL Manager|Pengurus langganan & BNPL|订阅与先买后付管理
Track renewals and instalment dates in one place.|Pantau pembaharuan dan ansuran di satu tempat.|集中管理续费和分期还款日。
Recurring subscription|Langganan berulang|定期订阅
Bill|Bil|账单
Investment|Pelaburan|投资
One time|Sekali|一次性
Weekly|Mingguan|每周
Monthly|Bulanan|每月
Yearly|Tahunan|每年
Add subscription|Tambah langganan|添加订阅
Plan an event|Rancang acara|添加收支计划
Type|Jenis|类型
First date|Tarikh pertama|首次日期
Repeat|Ulang|重复
Forecast only. No payments or ledger entries are made automatically.|Ramalan sahaja. Tiada bayaran atau rekod automatik.|仅用于预测，不会自动扣款或记账。
Possible subscriptions|Kemungkinan langganan|可能的订阅
Similar monthly charges in your statements. Confirm before adding a reminder.|Caj bulanan serupa dalam penyata. Sahkan sebelum menambah peringatan.|账单中出现相似的每月扣款，请确认后再添加提醒。
Monthly equivalent|Purata bulanan|月均订阅费
Annual subscription cost|Kos langganan tahunan|年化订阅费
Subscriptions + BNPL before|Langganan + BNPL sebelum|订阅与分期合计，截止至以下日期前
My subscriptions|Langganan saya|我的订阅
Paused|Dijeda|已暂停
Next renewal|Pembaharuan seterusnya|下次续费
Resume|Sambung|恢复
Pause|Jeda|暂停
Coming up|Akan datang|即将到期
No events|Tiada acara|暂无安排
Outflows|Aliran keluar|支出
Closing balance|Baki akhir|期末余额
Projected shortfall|Jangkaan kekurangan|预计余额不足
Previous|Sebelumnya|上一个
Today|Hari ini|今天
Week|Minggu|周
List|Senarai|列表
Bills & spending|Bil & perbelanjaan|账单与消费
Goals & investments|Matlamat & pelaburan|目标与投资
Balances include recorded transactions and plans from today. Past reminders and goal deadlines do not move money.|Baki merangkumi transaksi direkod dan rancangan mulai hari ini. Peringatan lalu dan tarikh sasaran tidak mengubah baki.|余额依据已记账交易和今天起的计划估算。过往提醒和目标截止日不影响余额。
Recorded|Direkod|已入账
Paid|Dibayar|已支付
Scheduled|Dijadualkan|已安排
Edit reminder|Sunting peringatan|编辑提醒
Record payment|Rekod bayaran|记入账本
Plan income|Rancang pendapatan|计划收入
Statement accounts|Akaun penyata|账单账户
Category breakdown|Pecahan kategori|分类明细
Select new rows|Pilih baris baharu|全选新交易
Clear selection|Kosongkan pilihan|清空选择
Possible duplicate|Kemungkinan pendua|疑似重复
Import history|Sejarah import|导入记录
Undo import|Batalkan import|撤销导入
Other entries depend on this account.|Transaksi lain menggunakan akaun ini.|该账户仍有关联交易，请先处理后续批次。
Remove the new account and its imported entries?|Alih keluar akaun baharu dan transaksi yang diimport?|删除新建的账户及本批导入的交易？
Remove these imported entries including edits?|Padam transaksi yang diimport termasuk suntingan?|删除这批导入记录及其修改？
Column mapping|Padanan lajur|指定列对应关系
Apply mapping|Gunakan padanan|应用列映射
Auto detect|Kesan automatik|自动识别
Description|Keterangan|交易说明
Debit|Debit|支出列
Credit|Kredit|收入列
Check column mapping.|Semak padanan lajur.|请勿重复选择列，金额列和收支两列只能选一种方式。
Check the number of rows and columns.|Semak bilangan baris dan lajur.|请检查文件行列数。
Loading|Memuatkan|加载中
Expense|Perbelanjaan|支出
Overdue|Tertunggak|已逾期
Subscriptions|Langganan|订阅开支
More|Lagi|更多
Fresh graduate|Graduan baharu|应届毕业生
Event name|Nama peristiwa|事件名称
Financial Reports|Laporan kewangan|财务报告
Financial profile|Profil kewangan|财务档案
Privacy Centre|Pusat privasi|隐私中心
Malaysia financial tools|Alat kewangan Malaysia|马来西亚财务工具
Map Comparison|Perbandingan peta|城市生活比较
Templates|Templat|情境模板
Custom scenario|Senario tersuai|自定义情境
Quick decision|Keputusan pantas|购买判断
Compare lives|Banding kehidupan|平行人生
Timeline|Garis masa|时间线
Review event|Semak peristiwa|确认事件
Choose at least one path|Pilih sekurang-kurangnya satu laluan|请至少选择一条路径
Direction|Arah|收支方向
Loan|Pinjaman|贷款
Asset purchase|Beli aset|购买资产
Asset sale|Jual aset|出售资产
Emergency|Kecemasan|紧急开支
Loan amount|Jumlah pinjaman|贷款金额
Initial cost (RM)|Kos awal (RM)|前期费用（RM）
Term (months)|Tempoh (bulan)|期限（月）
Frequency|Kekerapan|频率
Once|Sekali|一次性
Annual change (%)|Perubahan tahunan (%)|金额年变化率（%）
Start date|Tarikh mula|开始日期
End date|Tarikh tamat|结束日期
End date (optional)|Tarikh tamat (pilihan)|结束日期（选填）
Confirm event|Sahkan peristiwa|确认添加
Recurring & one-off flows|Aliran berkala dan sekali|定期与一次性收支
Decision timeline|Garis masa keputusan|决策时间线
Add event|Tambah peristiwa|添加事件
Describe a change|Terangkan perubahan|用文字描述变化
Review events|Semak peristiwa|检查事件
Stress tests|Ujian tekanan|压力测试
No income · 3 months|Tiada pendapatan · 3 bulan|失去收入 3 个月
Expenses +20%|Belanja +20%|开销增加 20%
Start outside forecast|Mula di luar tempoh unjuran|开始日期在预测期外
Business owner|Pemilik perniagaan|企业主
Freelancer|Pekerja bebas|自由职业者
Other|Lain-lain|其他
Forecast baseline|Asas unjuran|预测基准
Current ledger|Lejar semasa|当前账本
My planned flows|Aliran terancang|自定义收支
Scenario name|Nama senario|情境名称
Cash target (RM)|Sasaran tunai (RM)|现金目标（RM）
New scenario|Senario baharu|新建情境
Cash balance|Baki tunai|现金余额
First shortfall|Kekurangan pertama|首次现金不足
Reserve months|Bulan rizab|应急金月数
Independence age|Umur kebebasan kewangan|财务独立年龄
Anonymous CSV|CSV tanpa nama|匿名 CSV
Replace current draft?|Ganti draf semasa?|替换当前草稿？
Keep until deleted|Simpan sehingga dipadam|保留至手动删除
Tab session|Sesi tab|仅当前标签页
24 hours|24 jam|24 小时
7 days|7 hari|7 天
30 days|30 hari|30 天
Restart countdown|Mulakan semula kira detik|重新计时
Local data|Data tempatan|本地数据
Export|Eksport|导出
Delete profile now|Padam profil sekarang|立即删除档案
Export failed|Eksport gagal|导出失败
Hide profile name|Sembunyikan nama profil|隐藏档案姓名
Period|Tempoh|报告期间
Quarterly|Suku tahunan|季度
Annual|Tahunan|年度
Projection years|Tahun unjuran|预测年数
Statements|Penyata|财务报表
Money management|Pengurusan wang|资金管理
Projections|Unjuran|未来预测
Insights|Analisis|分析与行动
Current snapshot|Kedudukan semasa|当前快照
No records|Tiada rekod|暂无记录
Financial summary|Ringkasan kewangan|财务总结
Net cash flow|Aliran tunai bersih|净现金流
Previous period|Tempoh sebelumnya|上期
Income Δ|Perubahan pendapatan|收入变化
Expenses Δ|Perubahan belanja|支出变化
Net cash flow Δ|Perubahan aliran bersih|净现金流变化
Income & expenses|Pendapatan dan belanja|收入与支出
Profit or loss (SOPL)|Untung rugi (SOPL)|损益表（SOPL）
Expenses excl. principal|Belanja tanpa prinsipal|不含本金的支出
Surplus / deficit|Lebihan / defisit|盈余 / 赤字
Financial position (SOFP)|Kedudukan kewangan (SOFP)|财务状况表（SOFP）
Cash flow statement|Penyata aliran tunai|现金流量表
Opening balance|Baki awal|期初余额
Net transfers|Pindahan bersih|净转账
Spending behaviour|Corak belanja|消费行为
Budget performance|Prestasi bajet|预算执行
Outstanding|Belum dibayar|未偿金额
Savings performance|Prestasi simpanan|储蓄进度
Scenario comparison|Perbandingan senario|情境比较
Retirement readiness|Persediaan persaraan|退休准备度
Baseline|Asas|基准
No income|Tiada pendapatan|无收入
Emergency −RM5,000|Kecemasan −RM5,000|紧急支出 −RM5,000
Next month|Bulan depan|下个月
Action plan|Pelan tindakan|行动计划
Local estimates|Anggaran tempatan|本地规则估算
Start|Mula|开始
days|hari|天
Financial insights|Analisis kewangan|财务分析
Formal statements|Penyata rasmi|正式财务报表
Statement of profit or loss|Penyata untung rugi|损益表
Statement of financial position|Penyata kedudukan kewangan|财务状况表
Statement of cash flows|Penyata aliran tunai|现金流量表
Selected period|Tempoh pilihan|本期
Particulars|Butiran|项目
As at|Pada|截至
Unavailable|Tiada data|暂无资料
Salary income|Pendapatan gaji|薪资收入
Other income|Pendapatan lain|其他收入
Operating expense|Belanja operasi|日常费用
Interest paid|Faedah dibayar|利息支出
Principal repaid|Prinsipal dibayar|偿还本金
Asset purchases|Pembelian aset|购置资产
Asset proceeds|Hasil jualan aset|出售资产所得
Loan proceeds|Penerimaan pinjaman|借款流入
Internal transfers|Pindahan dalaman|账户内部转账
Operating receipts|Terimaan operasi|经营现金流入
Operating payments|Bayaran operasi|日常开支
Operating activities|Aktiviti operasi|经营活动净现金流
Investing activities|Aktiviti pelaburan|投资活动净现金流
Financing activities|Aktiviti pembiayaan|筹资活动净现金流
Net cash movement|Perubahan tunai bersih|现金净变动
Total income|Jumlah pendapatan|总收入
Total expenses|Jumlah perbelanjaan|总费用
Current assets|Aset semasa|流动资产
Non-current assets|Aset bukan semasa|非流动资产
Current liabilities|Liabiliti semasa|流动负债
Non-current liabilities|Liabiliti bukan semasa|非流动负债
Personal net worth|Nilai bersih peribadi|个人净资产
Maturity unknown|Tempoh tidak diketahui|期限待确认
No saved position for this date|Tiada rekod kedudukan pada tarikh ini|缺少截至该日的净资产快照
Earlier snapshot used|Rekod terdahulu digunakan|使用较早的快照，请核对日期
Check overlapping balances|Semak baki bertindih|请检查重复计算的余额
Missing repayment schedule|Jadual bayaran tidak lengkap|缺少还款计划，部分负债无法划分期限
Snapshot totals only|Jumlah rekod sahaja|旧快照仅含合计
Position mismatch|Kedudukan tidak seimbang|资产、负债与净资产不平衡
No recorded activity|Tiada transaksi direkodkan|该期间没有交易记录
Only records through today are included|Rekod sehingga hari ini sahaja|本期尚未结束，仅统计截至今天的记录
Unmatched transfers|Pindahan tidak sepadan|内部转账未抵消，请核对
Cash mismatch|Baki tunai tidak sepadan|现金余额不一致
Verify asset and loan balances in Net worth tracker|Semak aset dan pinjaman dalam rekod nilai bersih|请在净资产追踪器核对资产及借款余额
Review classifications|Semak pengelasan|核对分类
Reconciled|Sepadan|核对一致
Mismatch|Tidak sepadan|不一致
Cash reconciliation|Semakan tunai|现金勾稽
Position check|Semakan kedudukan|资产负债平衡
Data checks|Semakan data|数据检查
Reconciliation & missing data|Semakan dan data tidak lengkap|核对结果与缺失资料
Notes to financial statements|Nota kepada penyata kewangan|财务报表附注
Confirm classifications|Sahkan pengelasan|确认分类
Required per month|Diperlukan sebulan|每月需存
Remaining|Baki|剩余
On track|Mengikut rancangan|进度正常
Past due · Update the target date|Lewat · Kemas kini tarikh sasaran|已过期 · 请更新目标日期
Due before the next monthly contribution|Tamat sebelum simpanan bulan depan|下次存款前到期
Behind plan · Increase monthly savings or extend the date|Lewat daripada rancangan · Tambah simpanan bulanan atau lanjutkan tarikh|进度落后 · 请增加月存款或延后日期
Complete|Selesai|已完成
No monthly savings planned|Tiada simpanan bulanan dirancang|尚未设定每月存款
More than 100 years|Lebih 100 tahun|超过 100 年
Allocated savings cannot exceed the target.|Simpanan diperuntukkan tidak boleh melebihi sasaran.|已分配的储蓄不能超过目标金额。
Goal updated|Matlamat dikemas kini|目标已更新
Goal deleted|Matlamat dipadam|目标已删除
Budget updated|Bajet dikemas kini|预算已更新
Limit removed|Had dibuang|限额已移除
Monthly exception cleared|Pengecualian bulanan dibuang|已清除当月例外
Remove this goal and release its allocation?|Buang matlamat ini dan lepaskan peruntukannya?|删除此目标并释放已分配的储蓄？
Delete this entry and recalculate your balances?|Padam rekod ini dan kira semula baki?|删除此记录并重新计算余额？
Check the account label and closing balance.|Semak nama akaun dan baki akhir.|请检查账户名称和期末余额。
That account already exists. Select it to add more transactions.|Akaun itu sudah wujud. Pilih akaun tersebut untuk menambah transaksi.|该账户已存在，请选择它来添加交易。
This amount exceeds your unlinked balance.|Amaun ini melebihi baki yang belum dipautkan.|此金额超过未关联的余额。
Select an existing account.|Pilih akaun sedia ada.|请选择现有账户。
Invalid budget limit|Had bajet tidak sah|预算限额无效
Invalid amount|Amaun tidak sah|金额无效
Amount out of range|Amaun di luar julat|金额超出范围
Invalid chargeable income|Pendapatan bercukai tidak sah|应税收入无效
Invalid monthly pay or relief|Gaji bulanan atau pelepasan tidak sah|月薪或减免额无效
Invalid retirement assumptions|Andaian persaraan tidak sah|退休假设无效
Invalid study loan terms|Terma pinjaman pendidikan tidak sah|助学贷款条款无效
Invalid payment|Bayaran tidak sah|还款金额无效
Invalid instalment schedule|Jadual ansuran tidak sah|分期安排无效
Invalid partial payment|Bayaran sebahagian tidak sah|部分还款金额无效
Invalid compounding terms|Terma faedah kompaun tidak sah|复利参数无效
Projection out of range|Unjuran di luar julat|预测超出范围
Invalid loan terms|Terma pinjaman tidak sah|贷款条款无效
Invalid projection period.|Tempoh unjuran tidak sah.|预测期限无效。
Check your price, alternative, rate and payment period.|Semak harga, harga alternatif, kadar dan tempoh bayaran.|请检查价格、备选价格、利率和还款期。
Choose a supported decision.|Pilih keputusan yang disokong.|请选择支持的决策。
Enter a positive purchase price.|Masukkan harga pembelian yang positif.|请输入大于零的购买价格。
Down payment cannot exceed the purchase price.|Wang pendahuluan tidak boleh melebihi harga pembelian.|首付不能超过购买价格。
Select a valid interest method.|Pilih kaedah faedah yang sah.|请选择有效的计息方式。
Rent replaced exceeds non-debt expenses.|Sewa yang diganti melebihi belanja selain hutang.|替代的租金超过非债务开支。
Expense cut exceeds non-debt spending.|Pengurangan melebihi belanja selain hutang.|削减金额超过非债务开支。
Choose an age between your current and planned retirement ages.|Pilih umur antara umur semasa dan umur persaraan yang dirancang.|请选择当前年龄与计划退休年龄之间的岁数。
Invalid comparison period.|Tempoh perbandingan tidak sah.|比较期限无效。
Check your CSV headers, delimiters and quoted values.|Semak pengepala, pemisah dan nilai bertanda petik dalam CSV.|请检查 CSV 的列名、分隔符和引号内容。
No valid entries found.|Tiada rekod sah ditemui.|未找到有效记录。
Import up to 1,000 rows per file.|Import sehingga 1,000 baris setiap fail.|每个文件最多导入 1,000 行。
Required headers: Date, Description and Amount, or Date, Description, Debit and Credit.|Pengepala diperlukan: Date, Description dan Amount, atau Date, Description, Debit dan Credit.|必需列名：Date、Description 和 Amount，或 Date、Description、Debit 和 Credit。
Select at least one new transaction.|Pilih sekurang-kurangnya satu transaksi baharu.|请至少选择一笔新交易。
Not enough space for this account. Try a smaller statement.|Ruang tidak mencukupi untuk akaun ini. Cuba penyata yang lebih kecil.|存储空间不足，请尝试较小的账单。
Profile already exists. Log in instead.|Profil sudah wujud. Sila log masuk.|档案已存在，请直接登录。
No profile on this device. Register or choose a demo.|Tiada profil pada peranti ini. Daftar atau pilih demo.|本机没有此档案，请注册或选择演示档案。
Access reset simulated. Use any demo password.|Set semula akses disimulasi. Guna sebarang kata laluan demo.|已模拟重置，可使用任意演示密码。
Enter a question or choose a suggestion.|Masukkan soalan atau pilih cadangan.|请输入问题或选择建议。
I could not calculate a reply. Check your financial inputs and try again.|Jawapan tidak dapat dikira. Semak input kewangan dan cuba lagi.|无法计算答复，请检查财务资料后重试。
Clear this profile’s saved coach replies?|Kosongkan jawapan jurulatih yang disimpan untuk profil ini?|清除此档案保存的顾问回复？
Thank you. Feedback saved locally.|Terima kasih. Maklum balas disimpan pada peranti.|谢谢，反馈已保存在本机。
Profile updated|Profil dikemas kini|档案已更新
Restore this demo profile? Its edits, saved scenarios and responses will be lost.|Pulihkan profil demo ini? Suntingan, senario dan jawapan tersimpan akan hilang.|恢复此演示档案？所有修改、已保存情境和回复都会丢失。
Scenario saved|Senario disimpan|情境已保存
Scenario updated|Senario dikemas kini|情境已更新
Scenario removed|Senario dibuang|情境已删除
Delete this saved scenario?|Padam senario tersimpan ini?|删除此已保存情境？
Using actual balance|Menggunakan baki sebenar|正在使用实际余额
Below average|Bawah purata|低于平均
Storage full. Export your data before leaving.|Storan penuh. Eksport data anda sebelum keluar.|存储空间已满，离开前请导出数据。
Estimated savings|Anggaran simpanan|预计储蓄
Business Starter|Perniagaan Permulaan|企业入门版
Business Professional|Perniagaan Profesional|企业专业版
Enterprise|Perusahaan|企业旗舰版
Living expenses|Perbelanjaan hidup|生活开销
Monthly commitments|Komitmen bulanan|每月固定支出
Software Engineer|Jurutera perisian|软件工程师
University student|Pelajar universiti|大学生
Gig worker|Pekerja gig|零工从业者
Corporate employer|Majikan korporat|企业雇主
University administrator|Pentadbir universiti|大学行政人员
Annual salary growth|Pertumbuhan gaji tahunan|年薪增长
Investment return|Pulangan pelaburan|投资回报
Daily|Harian|当日
Trailing 7 days|7 hari lepas|最近 7 天
Selected month|Bulan dipilih|所选月份
6-month average|Purata 6 bulan|六个月平均
Includes zero months|Termasuk bulan sifar|含零收入月份
How long to keep this profile|Tempoh simpan profil ini|资料保留多久
`.trim().split(`
`).map(a=>{const[e,...n]=a.split("|");return[e,n]}));export{i as d};
