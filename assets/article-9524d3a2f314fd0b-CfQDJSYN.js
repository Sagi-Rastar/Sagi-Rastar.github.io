var e=`<h1>1 前言</h1>
<p>本次FPGA课设的题目需要三选二，内容都差不多，都是有关定时器的应用。其中我负责写第三题，以下是基础部分题目要求：<br>
<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/a934398a_image-20231116153820589.png" alt="a934398a_image-20231116153820589.png" loading="lazy" decoding="async"><br>
<strong>主要就是三个功能：</strong></p>
<ul>
<li>正常计时</li>
<li>以快速读分/时的方法校时</li>
<li>整点报时功能</li>
</ul>
<p>另外虽然课设没有要求，不过课上教的是VHDL，期末考也多半是，所以用的是VHDL语言。</p>
<p><strong>主要设计思路如下：</strong></p>
<ul>
<li>时钟源部分，首先列举出来整个系统可能需要用到的时钟频率，编写一个模块为整个系统提供时钟</li>
<li>正常计时部分，使用24/60进制的计时器，输出各自的个位与十位给显示模块</li>
<li>显示模块根据板载数码管电路编写具体模块，先编写点亮一个管的模块，再编写扫描模块</li>
<li>校时功能，利用二选一模块，根据指定按键电平高低，切换提供给时/分计时器的时钟是正常时钟源还是校时时钟源（倍速时钟源）</li>
<li>整点报时功能，根据当前正常计时器的输出，判断是否要报时，也就是是否要将鸣叫频率给蜂鸣器</li>
</ul>
<p><strong>扩展部分预计实现功能：</strong></p>
<ul>
<li>设置一个按键，用于使数码管切换显示正常计时界面和闹钟界面</li>
<li>除了正常计时部分，编写另外一个界面，用于设置闹钟时间</li>
<li>三个校时按键进行复用，除了调整正常计时部分的时间以外，也可以用来设置闹钟</li>
<li>当正常计时达到所设置的闹钟时间之后，蜂鸣器播放闹铃</li>
</ul>
<p>下面将开始逐步介绍设计过程，由于扩展部分的加入，因此完整的顶层文件设计过程将在扩展部分中进行记录。</p>
<h1>2 设计过程</h1>
<h2>2.1 开发环境与硬件资源</h2>
<p><strong>本次课设开发环境与硬件平台介绍如下：</strong></p>
<ul>
<li>IDE：Quartus Ⅱ 13.1</li>
<li>编辑器：vscode</li>
<li>硬件平台：黑金 AX301 开发板
<ul>
<li>主控：ALTERA 公司 Cyclone IV 系列的 EP4CE6F17C8</li>
</ul>
</li>
<li>烧录接口：USB-Blaster JTAG 接口</li>
<li>开发语言：VHDL</li>
<li>波形测试工具：逻辑分析仪</li>
</ul>
<p><strong>下面是本次课设将会使用到的硬件外设记录：</strong></p>
<ul>
<li>按键<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/68b4669f_image-20231116155650753.png" alt="68b4669f_image-20231116155650753.png" loading="lazy" decoding="async"></li>
<li>数码管<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/1ee53472_image-20231116155620779.png" alt="1ee53472_image-20231116155620779.png" loading="lazy" decoding="async"><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/080f0697_image-20231116155724788.png" alt="080f0697_image-20231116155724788.png" loading="lazy" decoding="async"></li>
<li>蜂鸣器<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/631473fe_image-20231116155813734.png" alt="631473fe_image-20231116155813734.png" loading="lazy" decoding="async"></li>
<li>外引调试引脚<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/d2faf987_image-20231116155901265.png" alt="d2faf987_image-20231116155901265.png" loading="lazy" decoding="async"></li>
</ul>
<h2>2.2 基础部分模块设计过程</h2>
<h3>2.2.1 分频器：</h3>
<p>分频器负责将原始频率分为整个系统所需要的所有时钟频率。</p>
<p><strong>根据设想，整个系统所需要的频率有：</strong></p>
<ul>
<li>正常计时频率：1Hz</li>
<li>校时计时频率：10Hz</li>
<li>秒报时蜂鸣器频率：500Hz</li>
<li>点报时蜂鸣器频率：1kHz</li>
</ul>
<h4>2.2.1.1 代码实现</h4>
<p>原理为提前定义好各个频率所需常数，每隔N个原始时钟周期后，将输出的时钟信号翻转一次，从而得到各个系统所需的时钟频率。</p>
<p>代码实现摘录如下：</p>
<pre><code class="language-vhdl">-- 实体定义 --------------------------------------------------------------------------------
entity diver is
  port
  (
    clk    : in std_logic; -- 输入时钟，原始的时钟频率
    clk_ot : out std_logic; -- 点报时蜂鸣器频率，1kHz
    clk_os : out std_logic; -- 秒报时蜂鸣器频率，500Hz
    clk1   : out std_logic; -- 输出时钟，设置界面分频，闹钟和校时功能,10Hz
    clk0   : out std_logic -- 输出时钟，正常计时分频，1Hz
  );
end diver;
</code></pre>
<pre><code class="language-vhdl">-- 结构体定义 ------------------------------------------------------------------------------
architecture bhv of diver is
  signal m_clk0     : std_logic; -- 正常计时频率为1Hz 
  signal m_clk1     : std_logic; -- 校时频率为10Hz 
  signal m_clk_os   : std_logic; -- 秒报时蜂鸣器频率为500Hz
  signal m_clk_ot   : std_logic; -- 点报时蜂鸣器频率为1kHz
  constant c_cnt_0  : integer := 25000000; -- 50MHz时钟，分频为50M/25000000 * 1/2 = 1Hz
  constant c_cnt_1  : integer := 2500000; -- 50MHz时钟，分频为50M/2500000 * 1/2 = 10Hz
  constant c_cnt_os : integer := 50000; -- 50MHz时钟，分频为50M/50000 * 1/2 = 500Hz
  constant c_cnt_ot : integer := 25000; -- 50MHz时钟，分频为50M/25000 * 1/2 = 1kHz
begin

  process (clk)
    variable cnt_0  : integer range 0 to c_cnt_0;
    variable cnt_1  : integer range 0 to c_cnt_1;
    variable cnt_os : integer range 0 to c_cnt_os;
    variable cnt_ot : integer range 0 to c_cnt_ot;
  begin

    if (clk'event and clk = '1') then -- 若上升沿，则计数
      cnt_0  := cnt_0 + 1;
      cnt_1  := cnt_1 + 1;
      cnt_os := cnt_os + 1;
      cnt_ot := cnt_ot + 1;

      if (cnt_0 = c_cnt_0) then -- 计数到c_cnt_0，输出正常计时时钟信号
        cnt_0 := 0;
        m_clk0 &lt;= not m_clk0;  -- 反转时钟信号
      end if;

      if (cnt_1 = c_cnt_1) then -- 计数到c_cnt_1，输出设置界面时钟信号
        cnt_1 := 0;
        m_clk1 &lt;= not m_clk1;
      end if;

      if (cnt_os = c_cnt_os) then -- 计数到c_cnt_os，输出秒报时蜂鸣器时钟信号
        cnt_os := 0;
        m_clk_os &lt;= not m_clk_os;
      end if;

      if (cnt_ot = c_cnt_ot) then -- 计数到c_cnt_ot，输出点报时蜂鸣器时钟信号
        cnt_ot := 0;
        m_clk_ot &lt;= not m_clk_ot;
      end if;
    end if;
  end process;
  clk0   &lt;= m_clk0;
  clk1   &lt;= m_clk1;
  clk_os &lt;= m_clk_os;
  clk_ot &lt;= m_clk_ot;
end bhv;
</code></pre>
<h4>2.2.1.2 实际测试波形</h4>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/c2cd0a47_image-20231117162109699.png" alt="c2cd0a47_image-20231117162109699.png" loading="lazy" decoding="async"></p>
<p>根据实际测量波形可知，原始时钟经过分频产生了四种预期中的频率信号，成功验证代码。</p>
<h3>2.2.2 计数器模块</h3>
<p>用于实现正常时钟的计数器，本质为24/60进制计数器。</p>
<h4>2.2.2.1 代码实现</h4>
<p>由所需实现的功能可知，本次需要编写的计数器为异步清零和同步使能的加法计数器。正常情况下，秒计数器的时钟源由正常计数时钟（1Hz）提供，分钟和小时计数器的时钟源由上一位的进位信号提供。</p>
<p>代码实现摘录如下，以秒计时器为例：</p>
<pre><code class="language-vhdl">-- 实体定义 --------------------------------------------------------------------------------
entity count_60_sec is
  port
  (
    clk, rst, en : in std_logic;
    q0, q1       : out std_logic_vector(3 downto 0);
    cout         : out std_logic
  );
end count_60_sec;
</code></pre>
<pre><code class="language-vhdl">-- 结构体定义 -------------------------------------------------------------------------------
architecture a of count_60_sec is
  signal m_clk      : std_logic;
  signal num0, num1 : std_logic_vector(3 downto 0); -- num0：个位数，num1：十位数
begin

  cout &lt;= '1' when (num0 = &quot;1001&quot; and num1 = &quot;0101&quot; and en = '1') else
    '0'; -- 59时输出进位信号

  process (rst, clk)
  begin

    m_clk &lt;= clk; -- 用于计数的时钟信号

    if (rst = '0') then -- 低电平复位
      num0 &lt;= &quot;0000&quot;;
      num1 &lt;= &quot;0000&quot;;

    elsif (m_clk'event and m_clk = '0') then -- 若下降沿，则计数

      if (en = '1') then

        if (num0 = &quot;1001&quot;) then -- 个位数计数到9，个位数归零
          num0 &lt;= &quot;0000&quot;;

          if (num1 = &quot;0101&quot;) then -- 个位数计数到9 &amp; 十位数计数到5，十位数归零
            num1 &lt;= &quot;0000&quot;;

          else
            num1 &lt;= num1 + 1;
          end if;

        else
          num0 &lt;= num0 + 1;
        end if;
      end if;
    end if;
  end process;
  q0 &lt;= num0; -- 输出个位数
  q1 &lt;= num1; -- 输出十位数
end a;
</code></pre>
<h4>2.2.2.2 实际测试波形</h4>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/6cb28633_image-20231117171919293.png" alt="6cb28633_image-20231117171919293.png" loading="lazy" decoding="async"></p>
<p>根据实际测量波形可知，以秒计时器为例，从图中可以看出模块输出为60进制加法器，成功验证代码。</p>
<h3>2.2.3 校时模块</h3>
<p>由题目可知，需要分配两个按键出来为分钟和小时位提供校时功能，也就是当按下按键之后，对应的计数器时钟源切换为频率较快的（10Hz）频率源，从而快速调整对应位的计数。因此可以编写二选一选择器以实现这个功能，由位选信号，也就是按键信号，来选择提供给计数器的时钟源。</p>
<h4>2.2.3.1 代码实现</h4>
<p>二选一选择器代码实现摘录如下：</p>
<pre><code class="language-vhdl">-- 实体定义 --------------------------------------------------------------------------------
entity mux21a is
  port
  (
    a, b, s : in std_logic;
    y       : out std_logic
  );
end mux21a;
</code></pre>
<pre><code class="language-vhdl">-- 结构定义 --------------------------------------------------------------------------------
architecture behav of mux21a is
begin

  process (a, b, s)
  begin

    if s = '0' then -- 按下按键，低电平
      y &lt;= b;
    else
      y &lt;= a;
    end if;
  end process;
end behav;
</code></pre>
<h4>2.2.3.2 实际测试波形</h4>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/11f85f44_image-20231117173417345.png" alt="11f85f44_image-20231117173417345.png" loading="lazy" decoding="async"></p>
<p>根据实际测量波形可知，以分计数器为例，正常情况下，时钟信号为来自秒计数器的进位信号，当按下按键的时候，时钟信号切换为10Hz，成功验证代码。</p>
<h3>2.2.4 整点报时模块</h3>
<p>检测到分达到59时，秒达到50、54、56、58时，向蜂鸣器输出500Hz的信号，检测分和秒都达到59的时候，向蜂鸣器输出1kHz的信号。</p>
<h4>2.2.4.1 代码实现</h4>
<p>代码实现摘录如下：</p>
<pre><code class="language-vhdl">-- 实体定义 --------------------------------------------------------------------------------
entity alarm is
  port
  (
    min0, min1, sec0, sec1 : in std_logic_vector(3 downto 0); -- 分计时器和秒计时器输入
    h_buz                  : in std_logic; -- hour报时 接diver给的频率
    s_buz                  : in std_logic; -- sec报时 接diver给的频率
    speak                  : out std_logic -- 蜂鸣器输入端口
  );
end alarm;
</code></pre>
<pre><code class="language-vhdl">-- 结构定义 --------------------------------------------------------------------------------
architecture behav of alarm is
begin
  process (min1, min0, sec1, sec0)
  begin
    if (min1 = &quot;0101&quot; and min0 = &quot;1001&quot; and sec1 = &quot;0101&quot; and sec0 = &quot;1001&quot;) then
      speak &lt;= h_buz;
    elsif (min1 = &quot;0101&quot; and min0 = &quot;1001&quot; and sec1 = &quot;0101&quot;) and (sec0 = &quot;0000&quot; or sec0 = &quot;0010&quot; or sec0 = &quot;0100&quot; or sec0 = &quot;0110&quot; or sec0 = &quot;1000&quot;) then
      speak &lt;= s_buz;
    else
      speak &lt;= '1';
    end if;
  end process;
end behav;
</code></pre>
<h4>2.2.4.2 实际测试波形</h4>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/d36cb704_image-20231117174839213.png" alt="d36cb704_image-20231117174839213.png" loading="lazy" decoding="async"><br>
<em>整秒500Hz报时</em></p>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/fdf28d06_image-20231117174931426.png" alt="fdf28d06_image-20231117174931426.png" loading="lazy" decoding="async"><br>
<em>整点1kHz报时</em></p>
<p>根据实际测量波形可知，当分和秒计数器达到指定位置时，开始按照要求向蜂鸣器输出指定频率的信号，成功验证代码。</p>
<h3>2.2.5 数码管显示模块</h3>
<p>该模块 <code>seg_show.vhd</code> 包含有一个子模块 <code>seg_dsp.vhd</code> 其中 <code>seg_show.vhd</code> 负责进行扫描操作与输出电平信号给数码管的部分， <code>seg_dsp.vhd</code> 负责描述数据和实际数码管的对应关系，与告知 <code>seg_show.vhd</code> 当前时刻数码管的数据与位号的部分。</p>
<h4>2.2.5.1 代码实现</h4>
<p><code>seg_dsp.vhd</code> 代码实现摘录如下：</p>
<pre><code class="language-vhdl">-- 实体定义 --------------------------------------------------------------------------------
entity seg_dsp is
  port
  (
    -- 小数点
    dot : in std_logic;
    -- 数码管数字
    dat_num : in integer range 0 to 9;
    -- 选择数码管
    sel_num : in integer range 0 to 6;
    -- 输出引脚
    seg_sel  : out std_logic_vector(5 downto 0);
    seg_data : out std_logic_vector(7 downto 0)
  );
end seg_dsp;
</code></pre>
<pre><code class="language-vhdl">-- 结构定义 ------------------------------------------------------------------------------
architecture bhv of seg_dsp is
  signal dat : std_logic_vector(6 downto 0) := (others =&gt; '1');
  signal sel : std_logic_vector(5 downto 0) := (others =&gt; '1');
begin

  process (dat_num)
  begin
    -- 根据数码管点亮表进行赋值
    case(dat_num) is
      when 0      =&gt; dat      &lt;= &quot;1000000&quot;;
      when 1      =&gt; dat      &lt;= &quot;1111001&quot;;
      when 2      =&gt; dat      &lt;= &quot;0100100&quot;;
      when 3      =&gt; dat      &lt;= &quot;0110000&quot;;
      when 4      =&gt; dat      &lt;= &quot;0011001&quot;;
      when 5      =&gt; dat      &lt;= &quot;0010010&quot;;
      when 6      =&gt; dat      &lt;= &quot;0000010&quot;;
      when 7      =&gt; dat      &lt;= &quot;1111000&quot;;
      when 8      =&gt; dat      &lt;= &quot;0000000&quot;;
      when 9      =&gt; dat      &lt;= &quot;0010000&quot;;
      when others =&gt; dat &lt;= &quot;1111111&quot;;
    end case;

  end process;

  process (sel_num)
  begin

    -- 选择数码管
    case(sel_num) is
      when 0      =&gt; sel      &lt;= &quot;111110&quot;;
      when 1      =&gt; sel      &lt;= &quot;111101&quot;;
      when 2      =&gt; sel      &lt;= &quot;111011&quot;;
      when 3      =&gt; sel      &lt;= &quot;110111&quot;;
      when 4      =&gt; sel      &lt;= &quot;101111&quot;;
      when 5      =&gt; sel      &lt;= &quot;011111&quot;;
      when 6      =&gt; sel      &lt;= &quot;111111&quot;;
      when others =&gt; sel &lt;= &quot;111111&quot;;
    end case;
  end process;
  seg_data &lt;= dot &amp; dat;
  seg_sel &lt;= sel;
end bhv;
</code></pre>
<p><code>seg_show.vhd</code> 代码实现摘录如下：</p>
<pre><code class="language-vhdl">-- 实体定义 --------------------------------------------------------------------------------
entity seg_show is
  port
  (
    clk : in std_logic; -- 扫描时钟
    -- 数码管数据，每个数码管4个字节
    data : in std_logic_vector(23 downto 0);
    -- 输出引脚
    seg_sel  : out std_logic_vector(5 downto 0);
    seg_data : out std_logic_vector(7 downto 0)
  );
end seg_show;
</code></pre>
<pre><code class="language-vhdl">-- 结构体定义 ------------------------------------------------------------------------------
architecture bhv of seg_show is

  -- 中间信号
  signal n1, n2, n3, n4, n5, n6 : integer range 0 to 9;
  signal st                     : integer range 0 to 6;

  signal nownum : integer range 0 to 9;
  signal nowsel : integer range 0 to 5;
  signal nowdot : std_logic;

  -- 数码管显示模块，数据与显示的映射关系
  component seg_dsp
    port
    (
      dot      : in std_logic;
      dat_num  : in integer range 0 to 9;
      sel_num  : in integer range 0 to 5;
      seg_sel  : out std_logic_vector(5 downto 0);
      seg_data : out std_logic_vector(7 downto 0)
    );
  end component;

begin

  -- 顺序扫描 
  process (clk)
  begin
    if (clk'event and clk = '1') then -- 上升沿触发
      if (st &lt; 6) then -- st为扫描的位数，循环扫描
        st &lt;= st + 1;
      else
        st &lt;= 0;
      end if;
    end if;
  end process;

  -- 赋值扫描数据 st变化时触发
  process (st)
  begin
    -- 将六个数字分开来，低位在前
    n1 &lt;= to_integer(unsigned(data(3 downto 0)));
    n2 &lt;= to_integer(unsigned(data(7 downto 4)));
    n3 &lt;= to_integer(unsigned(data(11 downto 8)));
    n4 &lt;= to_integer(unsigned(data(15 downto 12)));
    n5 &lt;= to_integer(unsigned(data(19 downto 16)));
    n6 &lt;= to_integer(unsigned(data(23 downto 20)));

    case(st) is
      when 0 =&gt; nownum &lt;= n1;
      nowsel           &lt;= 0;
      nowdot           &lt;= '1';
      when 1 =&gt; nownum &lt;= n2;
      nowsel           &lt;= 1;
      nowdot           &lt;= '1';
      when 2 =&gt; nownum &lt;= n3;
      nowsel           &lt;= 2;
      nowdot           &lt;= '0';
      when 3 =&gt; nownum &lt;= n4;
      nowsel           &lt;= 3;
      nowdot           &lt;= '1';
      when 4 =&gt; nownum &lt;= n5;
      nowsel           &lt;= 4;
      nowdot           &lt;= '0';
      when 5 =&gt; nownum &lt;= n6;
      nowsel           &lt;= 5;
      nowdot           &lt;= '1';
      when others =&gt; null;
    end case;
  end process;

  --例化数码管显示模块	
  u1 : seg_dsp port map
  (
    dot      =&gt; nowdot,
    dat_num  =&gt; nownum,
    sel_num  =&gt; nowsel,
    seg_sel  =&gt; seg_sel,
    seg_data =&gt; seg_data
  );
end bhv;
</code></pre>
<h4>2.2.5.2 实际现象</h4>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/FPGA%E7%94%B5%E5%AD%90%E9%92%9F%E8%AF%BE%E8%AE%BE%E8%AE%BE%E8%AE%A1%E8%BF%87%E7%A8%8B/0430aa04_image-20231117180301795.jpg" alt="0430aa04_image-20231117180301795.jpg" loading="lazy" decoding="async"></p>
<p>根据实际现象成功验证代码。</p>
<h2>2.3 基础部分顶层设计</h2>
<p>经过各个模块的编写与实际验证，在顶层文件部分便可以将模块例化，再按照事先设计的方式将各个模块连接起来，以下为顶层文件各个部分的具体设计记录。</p>
<h3>2.3.1 顶层端口定义</h3>
<p>以下为顶层文件的端口定义代码摘录：</p>
<pre><code class="language-vhdl">-- 实体定义 --------------------------------------------------------------------------------
entity mainDesign is
  port
  (
    clk                        : in std_logic; -- 50MHz
    key_shift                  : in std_logic; -- 切换功能按键 原始按键信号
    key_sec, key_min, key_hour : in std_logic; -- 校时按键
    seg_sel                    : buffer std_logic_vector(5 downto 0); -- 数码管位选
    seg_data                   : buffer std_logic_vector(7 downto 0); -- 数码管数据

    test1 : out std_logic_vector(7 downto 0); -- 测试信号
    speak : buffer std_logic -- 整点报时、闹钟
  );
end mainDesign;
</code></pre>
<p><strong>各个端口的解释如下：</strong></p>
<ul>
<li><code>clk</code> 为整个系统的源时钟，频率为 50MHz。</li>
<li><code>key_shift</code> 为切换正常界面和闹钟设置界面的按键，其电平影响数码管显示画面为正常时钟还是闹钟设置界面，并影响三个校时按键的功能，即是为正常时钟计时器还是闹钟计时器选择时钟源。</li>
<li><code>key_sec, key_min, key_hour</code> 为三个校时按键，其中，当秒校时按键被按下时，正常计时器对应位归零，闹钟计时器对应位被提供校时时钟；当分钟和小时的校时按键被按下时，正常/闹钟计时器对应位被提供校时时钟。</li>
<li><code>seg_sel</code> 和 <code>seg_data</code> 分别为数码管位选信号和数码管数据信号，之所以定义为 buffer 是为了向测试信号输出用。</li>
<li><code>test1</code> 为测试信号输出，通过在结构体部分更改向其输出的信号，可以利用外部逻辑分析仪查看波形，以进行调试。</li>
<li><code>speak</code> 为蜂鸣器信号输出。</li>
</ul>
<h3>2.3.2 顶层结构体定义</h3>
<h4>2.3.2.1 引入元件</h4>
<p>基础部分所用到的元件有如下部分：</p>
<pre><code class="language-vhdl">-- 结构定义 --------------------------------------------------------------------------------
architecture behav of mainDesign is

-- 组件实例化 -- 
  component diver is -- 分频器 
    port
    (
      clk    : in std_logic; -- 输入时钟，原始的时钟频率
      clk_ot : out std_logic; -- 点报时蜂鸣器频率，1kHz
      clk_os : out std_logic; -- 秒报时蜂鸣器频率，500Hz
      clk1   : out std_logic; -- 输出时钟，设置界面分频，闹钟和校时功能,10Hz
      clk0   : out std_logic -- 输出时钟，正常计时分频，1Hz
    );
  end component diver;

  component count_24_hour is -- 24进制计数器，时计数
    port
    (
      clk, rst, en : in std_logic; -- 输入时钟，复位信号，使能信号
      q0, q1       : out std_logic_vector(3 downto 0); -- 0：个位，1：十位
      cout         : out std_logic -- 进位输出
    );
  end component count_24_hour;

  component count_60_min is -- 60进制计数器，分计数
    port
    (
      clk, rst, en : in std_logic;
      q0, q1       : out std_logic_vector(3 downto 0); -- 0：个位，1：十位
      cout         : out std_logic -- 进位输出
    );
  end component count_60_min;

  component count_60_sec is -- 60进制计数器，秒计数
    port
    (
      clk, rst, en : in std_logic;
      q0, q1       : out std_logic_vector(3 downto 0); -- 0：个位，1：十位
      cout         : out std_logic -- 进位输出
    );
  end component count_60_sec;

  component seg_show is
    port
    (
      clk : in std_logic; --复位及扫描时钟
      --数码管数据，每个数码管4个字节
      data : in std_logic_vector(23 downto 0);
      --输出引脚
      seg_sel  : out std_logic_vector(5 downto 0);
      seg_data : out std_logic_vector(7 downto 0)
    );
  end component seg_show;

  component mux21a is -- 二选一实现校时，选择快慢信号，低电平选择快信号b
    port
    (
      a, b, s : in std_logic; -- a：正常进位时钟，b：快信号，s：按键电平
      y       : out std_logic -- 输出信号
    );
  end component mux21a;

  component alarm is -- 整点或指定秒数报时
    port
    (
      min0, min1, sec0, sec1 : in std_logic_vector(3 downto 0); -- 分计时器和秒计时器输入
      h_buz                  : in std_logic; -- hour报时 接diver给的频率
      s_buz                  : in std_logic; -- sec报时 接diver给的频率
      speak                  : out std_logic -- 蜂鸣器输入端口
    );
  end component alarm;
</code></pre>
<p>由于正常计时器输出的都是各自的个位与十位数据，数码管显示模块的输入需要 24 位的数据，因此在顶层文件中需要将各个计时器的输出组合起来，合并输入到数码管显示模块中：</p>
<pre><code class="language-vhdl">process (clk_os)
begin
  seg_show_data &lt;= n6 &amp; n5 &amp; n4 &amp; n3 &amp; n2 &amp; n1;
end process;
</code></pre>
<p>至此，基础部分已基本完成。由于扩展部分的加入，元件引入和例化部分代码有所变更，因此完整的顶层文件代码将在扩展部分逐步论述。</p>
<blockquote>
<p>以上为基础部分的课设过程记录，拓展部分待更新。</p>
</blockquote>
<h2>2.4 扩展部分顶层设计</h2>
`;export{e as default};