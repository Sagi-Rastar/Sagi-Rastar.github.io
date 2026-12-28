var e=`<h1>1 【学习笔记】STM32中的GPIO框图解析与软件配置</h1>
<h2>1.1 GPIO简介</h2>
<p>GPIO全称为General-purpose I/O ports，一般译为“通用输入输出端口”，是STM32单片机中最基础的外设之一。
<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/eea5898c_20230106182513.png" alt="eea5898c_20230106182513.png" loading="lazy" decoding="async"></p>
<blockquote>
<p>STM32芯片架构简图 参考&lt;STM32库开发实战指南——基于野火MINI开发板&gt;</p>
</blockquote>
<p>GPIO有输出输入两种功能，可以实现与外部通讯、控制外部设备以及数据采集等功能。GPIO分为多组port，每一组port下一般有16个pin。</p>
<blockquote>
<p>GPIOA12，为A组第12号引脚。（关于port和pin的叫法属于个人习惯）</p>
</blockquote>
<p><code>输出功能</code>可以实现控制引脚输出高低电平，实现开关控制，也可以接入继电器# 【学习笔记】STM32中的GPIO框图解析与软件配置</p>
<h2>1.2 GPIO简介</h2>
<p>GPIO全称为General-purpose I/O ports，一般译为“通用输入输出端口”，是STM32单片机中最基础的外设之一。
<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/eea5898c_20230106182513.png" alt="eea5898c_20230106182513.png" loading="lazy" decoding="async"></p>
<blockquote>
<p>STM32芯片架构简图 参考&lt;STM32库开发实战指南——基于野火MINI开发板&gt;</p>
</blockquote>
<p>GPIO有输出输入两种功能，可以实现与外部通讯、控制外部设备以及数据采集等功能。GPIO分为多组port，每一组port下一般有16个pin。</p>
<blockquote>
<p>GPIOA12，为A组第12号引脚。（关于port和pin的叫法属于个人习惯）</p>
</blockquote>
<p><code>输出功能</code>可以实现控制引脚输出高低电平，实现开关控制，也可以接入继电器与三极管，实现控制大功率电路通断。</p>
<p><code>输入功能</code>可以实现检测外部电平、读取引脚状态、采集模拟信号等功能。</p>
<p>下面对GPIO基本框图进行分析，了解GPIO主要的工作原理。</p>
<blockquote>
<p>过一遍理解就可，有个印象</p>
</blockquote>
<h2>1.3 GPIO基本框图</h2>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/768974d0_20230106151230.png" alt="768974d0_20230106151230.png" loading="lazy" decoding="async">
虽然标注的有点花花绿绿（）但是大致上可以分为三个部分：</p>
<ul>
<li>紫色为引脚与外部设备连接的端口。</li>
<li>以蓝色箭头为主线的一串冷色相关的，为输入模式相关的电路。</li>
<li>以红色箭头为主线的一串暖色相关的，为输出模式相关的电路。</li>
</ul>
<hr>
<p>首先是紫色的<code>保护二极管与上下拉电阻</code>。</p>
<p>引脚电压高于 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>V</mi><mrow><mi>D</mi><mi>D</mi></mrow></msub></mrow><annotation encoding="application/x-tex">V_{DD}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.83333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.22222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.32833099999999993em;"><span style="top:-2.5500000000000003em;margin-left:-0.22222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.02778em;">D</span><span class="mord mathnormal mtight" style="margin-right:0.02778em;">D</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> ，上方二极管导通。
引脚电压低于 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>V</mi><mrow><mi>S</mi><mi>S</mi></mrow></msub></mrow><annotation encoding="application/x-tex">V_{SS}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.83333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.22222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.32833099999999993em;"><span style="top:-2.5500000000000003em;margin-left:-0.22222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.05764em;">S</span><span class="mord mathnormal mtight" style="margin-right:0.05764em;">S</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> ，下方二极管导通。</p>
<p>这样就可以防止不正常的电压引入芯片导致芯片烧毁。但要注意，纵使有这样的保护也不能直接外接大功率驱动器件。</p>
<hr>
<p>其次是红色的<code>输出模式</code>这一条线，从左往右看。</p>
<p>由<code>输出数据寄存器GPIOx_ODR</code>开始，单片机可以对该寄存器修改值，从而给输出控制一个信号。
除此之外对<code>置位/复位寄存器 GPIOx_BSRR</code>的值进行修改也可以影响”输出数据寄存器“的值。</p>
<p>由这两个寄存器给出信号之后，通过一个开关接入输出控制。该开关可以控制是由”输出数据寄存器“还是由其他片上外设作为”输出源“。</p>
<blockquote>
<p>例如要使用串口的时候，需要一个通讯发送引脚的时候，就可以将某个GPIO引脚配置为串口复用功能。</p>
</blockquote>
<p>最关键的是由P-MOS与N-MOS两个管子组成的单元电路。这个单元电路使得GPIO的输出模式有两个模式，分别是<code>推挽输出</code>和<code>开漏输出</code>。</p>
<p><code>推挽输出</code>中
输出源给高电平，经过反向，上方的P-MOS导通，下方的N-MOS关闭，对外输出高电平；
输出源给低电平，经过反向，上方N-MOS管关闭，上方P-MOS导通，对外输出低电平；</p>
<p><code>开漏输出</code>中，上方的P_MOS不工作
当N-MOS导通的时候对外输出为低电平（接地）；
当N-MOS关闭的时候对外为高阻态，正常使用的时候需要接上拉电阻；此时等效于开漏电路，具有“线与”特性，一般应用在I2C、SMBUS通讯等需要“线与”功能的总线电路中，或者需要输出电平不匹配的时候。</p>
<blockquote>
<p>比如需要输出 5 伏的高电平，就可以在外部接一个上拉电阻，上拉电源为 5 伏， 并且把GPIO设置为开漏模式，当输出高阻态时，由上拉电阻和电源向外输出 5 伏的电平。</p>
</blockquote>
<hr>
<p>最后是蓝色的<code>输入模式</code>这一条线，从右往左看。</p>
<p>通过引脚采集电压之后，首先通过上/下拉电阻，配置成上/下拉输入，随后接一个TTL肖特基触发器，进行模数转换。</p>
<p>最后将触发器给出的数字信号存储在“输入数据寄存器GPIOx_IDR”中，通过读取该寄存器就可以了解GPIO引脚的电平状态。</p>
<p>输入模式中的复用功能输入与复用功能输出类似，也只是不经过“输入数据寄存器”，直接连接其他的片上外设，让别的外设读取引脚状态。</p>
<blockquote>
<p>例如使用串口通讯，需要一个通讯接收引脚的时候，就可以将某个GPIO引脚配置为串口复用功能。此处与输出模式的复用功能输入所举的例子对应。</p>
</blockquote>
<p>模拟输入与输出的通道是当引脚需要做ADC/DAC的时候，需要用原始信号时所提供的通道。
<code>ADC</code>时需要采集原始的模拟信号，因此不经过触发器。
<code>DAC</code>时需要输出原始的模拟信号，因此不经过双MOS管的结构。</p>
<blockquote>
<p>A for analog, D for digital. ADC-模数转换，DAC数模转换。</p>
</blockquote>
<hr>
<p>至此基本将GPIO的原理框图进行了一遍梳理，下面为在HAL库中如何配置GPIO的一些记录。</p>
<h2>1.4 HAL库中GPIO的配置</h2>
<blockquote>
<p>本节例程参考野火的&lt;STM32 HAL库开发实战指南——F103系列&gt;使用固件库点亮LED一章</p>
</blockquote>
<p>首先明确一下软件上的层级关系：</p>
<p>LED灯的控制相关的代码不属于STM32HAL库的内容，一般将这样的控制代码封装在另外的文件中。本次例程中将文件名命名为<code>bsp_led.c</code>与<code>bsp_led.h</code>，这里的bsp是<code>Board Support Packet</code>的简写，即板级支持包。</p>
<blockquote>
<p>对bsp的个人理解：不同外设的控制代码。</p>
</blockquote>
<p>本次使用的开发板是<code>野火的F103-MINI 开发板</code>，下面是本次例程所涉及的硬件原理图：</p>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/c93a6652_20230111150900.png" alt="c93a6652_20230111150900.png" loading="lazy" decoding="async"></p>
<p>如图所示容易看出，若将这两个GPIO引脚设置为低电平即可点亮LED。</p>
<p>本次例程中关于引脚定义的宏：</p>
<blockquote>
<p>bsp_led.h</p>
</blockquote>
<pre><code class="language-c">//引脚定义
/*******************************************************/

#define LED1_PIN                  GPIO_PIN_2               
#define LED1_GPIO_PORT            GPIOC                    
#define LED1_GPIO_CLK_ENABLE()   __HAL_RCC_GPIOC_CLK_ENABLE()

#define LED2_PIN                  GPIO_PIN_3              
#define LED2_GPIO_PORT            GPIOC                      
#define LED2_GPIO_CLK_ENABLE()   __HAL_RCC_GPIOC_CLK_ENABLE()

/************************************************************/
</code></pre>
<pre><code class="language-c">/** 控制LED灯亮灭的宏，
	* LED低电平亮，设置ON=0，OFF=1
	* 若LED高电平亮，把宏设置成ON=1 ，OFF=0 即可
	*/
#define ON  GPIO_PIN_RESET
#define OFF GPIO_PIN_SET

/* 带参宏，可以像内联函数一样使用 */
#define LED1(a)	HAL_GPIO_WritePin(LED1_GPIO_PORT,LED1_PIN,a)

#define LED2(a)	HAL_GPIO_WritePin(LED2_GPIO_PORT,LED2_PIN,a)

/* 直接操作寄存器的方法控制IO */
#define	digitalHi(p,i)			{p-&gt;BSRR=i;}			              //设置为高电平
#define digitalLo(p,i)			{p-&gt;BSRR=(uint32_t)i &lt;&lt; 16;}		 //输出低电平
#define digitalToggle(p,i)		{p-&gt;ODR ^=i;}		            	//输出反转状态

/* 定义控制IO的宏 */
#define LED1_TOGGLE		digitalToggle(LED1_GPIO_PORT,LED1_PIN)
#define LED1_OFF		digitalHi(LED1_GPIO_PORT,LED1_PIN)
#define LED1_ON			digitalLo(LED1_GPIO_PORT,LED1_PIN)

#define LED2_TOGGLE		digitalToggle(LED2_GPIO_PORT,LED2_PIN)
#define LED2_OFF		digitalHi(LED2_GPIO_PORT,LED2_PIN)
#define LED2_ON			digitalLo(LED2_GPIO_PORT,LED2_PIN)

					
//黑(全部关闭)
#define LED_RGBOFF	\\
		LED1_OFF;\\
		LED2_OFF
</code></pre>
<p>此处控制LED亮灭的操作是直接向<code>BSRR</code>写入控制指令来实现的，对<code>BSRR</code>低 16 位 写 1 输出高电平，对<code>BSRR</code>高 16 位写 1 输出低电平。同时，对<code>ODR</code>某位进行异或操作可反转位的状态。</p>
<blockquote>
<p><code>BSRR</code>和<code>ODR</code>在前文详解GPIO框图的输出模式时候提到过
<code>BSRR</code>：置位/复位寄存器 GPIOx_BSRR，Bit Set/Reset Register
<code>ODR</code>：输出数据寄存器GPIOx_ODR，Output Data Register
<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/32373744_20230111155258.png" alt="32373744_20230111155258.png" loading="lazy" decoding="async"></p>
</blockquote>
<blockquote>
<p>由<code>输出数据寄存器GPIOx_ODR</code>开始，单片机可以对该寄存器修改值，从而给输出控制一个信号。
除此之外对<code>置位/复位寄存器 GPIOx_BSRR</code>的值进行修改也可以影响”输出数据寄存器“的值。</p>
</blockquote>
<hr>
<p>下面是本次例程的配置GPIO编程要点：</p>
<ul>
<li>
<p><strong>使能GPIO端口时钟</strong> 要使用这个外设，首先得使能时钟，没什么说的。</p>
<blockquote>
<p>bsp_led.c</p>
</blockquote>
<pre><code class="language-c++">/*开启LED相关的GPIO外设时钟*/
LED1_GPIO_CLK_ENABLE();
LED2_GPIO_CLK_ENABLE();
</code></pre>
</li>
</ul>
<p>这里使能时钟用的函数是宏定义的名字，实际是用<code>__HAL_RCC_GPIOx_CLK_ENABLE()</code>这个函数。</p>
<blockquote>
<p>注意<code>GPIOx</code>改成实际的port口。
这里的GPIO时钟宏<code>__HAL_RCC_GPIOx_CLK_ENABLE()</code>是 STM32HAL库定义的GPIO端口时钟相关的宏，它的作用与<code>GPIO_PIN_x</code>这类宏类似，是用于指示寄存器位的，方便库函数使用。</p>
</blockquote>
<ul>
<li>
<p><strong>初始化GPIO目标引脚为推挽输出模式，配置GPIO初始化结构体</strong> 没有什么特殊需求，所以输出模式直接使用推挽输出模式</p>
<blockquote>
<p>bsp_led.c</p>
</blockquote>
<pre><code class="language-c++">/*选择要控制的GPIO引脚*/															   
GPIO_InitStruct.Pin = LED1_PIN;	

/*设置引脚的输出类型为推挽输出*/
GPIO_InitStruct.Mode = GPIO_MODE_OUTPUT_PP;  

/*设置引脚为上拉模式*/
GPIO_InitStruct.Pull = GPIO_PULLUP;

/*设置引脚速率为高速 */   
GPIO_InitStruct.Speed = GPIO_SPEED_FREQ_HIGH;
</code></pre>
</li>
</ul>
<p>这里配置了四个东西，分别是：
<code>GPIO_InitStruct.Pin</code>：pin号
<code>GPIO_InitStruct.Mode</code>：输出模式
<code>GPIO_InitStruct.Pull</code>：上下拉模式
<code>GPIO_InitStruct.Speed</code>：引脚速率 其中HAL库中配置输出模式：
推挽输出<code>GPIO_MODE_OUTPUT_PP</code>；
开漏输出<code>GPIO_MODE_OUTPUT_OD</code>；
复用推挽输出<code>GPIO_MODE_AF_PP</code>；
复用开漏输出<code>GPIO_MODE_AF_OD</code>；
……等等</p>
<blockquote>
<p>其中的简写全称记录如下：
PP for push-pull，推挽
OD for open-drain，开漏
AF for alternate function，复用功能
关于HAL库中GPIO初始化结构体成员变量的配置，考虑到本次例程的篇幅，现简单记录如上，后面有时间做一个总结。 下面是整个初始化函数的程序：</p>
</blockquote>
<blockquote>
<p>bsp_led.c</p>
</blockquote>
<pre><code class="language-c++">void LED_GPIO_Config(void)
{		
    /*定义一个GPIO_InitTypeDef类型的结构体*/
    GPIO_InitTypeDef  GPIO_InitStruct;

    /*开启LED相关的GPIO外设时钟*/
    LED1_GPIO_CLK_ENABLE();
    LED2_GPIO_CLK_ENABLE();

    /*设置引脚的输出类型为推挽输出*/
    GPIO_InitStruct.Mode  = GPIO_MODE_OUTPUT_PP;  

    /*设置引脚为上拉模式*/
    GPIO_InitStruct.Pull  = GPIO_PULLUP;

    /*设置引脚速率为高速 */   
    GPIO_InitStruct.Speed = GPIO_SPEED_FREQ_HIGH;

    /*调用库函数，使用上面配置的GPIO_InitStructure初始化GPIO*/
    /*选择要控制的GPIO引脚*/
    GPIO_InitStruct.Pin = LED1_PIN;	
    HAL_GPIO_Init(LED1_GPIO_PORT, &amp;GPIO_InitStruct);	

    /*选择要控制的GPIO引脚*/															   
    GPIO_InitStruct.Pin = LED2_PIN;	
    HAL_GPIO_Init(LED2_GPIO_PORT, &amp;GPIO_InitStruct);	

    /*关闭RGB灯*/
    LED_RGBOFF;
}
</code></pre>
<ul>
<li>
<p><strong>编写简单测试程序，控制GPIO引脚输出高低电平</strong> main函数</p>
<blockquote>
<p>main.c</p>
</blockquote>
<pre><code class="language-c++">int main(void)
{
    /* 系统时钟初始化成72 MHz */
    SystemClock_Config();

    /* LED 端口初始化 */
    LED_GPIO_Config();

    /* 控制LED灯 */
    while (1)
    {
        LED1( ON );			 // 亮 
        HAL_Delay(1000);
        LED1( OFF );		  // 灭
    
        LED2( ON );			// 亮 
        HAL_Delay(1000);
        LED2( OFF );		  // 灭  
    }
}
</code></pre>
<blockquote>
<p>控制LED使用的宏定义</p>
<pre><code class="language-c++">/* 直接操作寄存器的方法控制IO */
#define	digitalHi(p,i)			{p-&gt;BSRR=i;}			              //设置为高电平
#define digitalLo(p,i)			{p-&gt;BSRR=(uint32_t)i &lt;&lt; 16;}		 //输出低电平
#define digitalToggle(p,i)		{p-&gt;ODR ^=i;}		            	//输出反转状态


/* 定义控制IO的宏 */
#define LED1_TOGGLE		digitalToggle(LED1_GPIO_PORT,LED1_PIN)
#define LED1_OFF		digitalHi(LED1_GPIO_PORT,LED1_PIN)
#define LED1_ON			digitalLo(LED1_GPIO_PORT,LED1_PIN)

#define LED2_TOGGLE		digitalToggle(LED2_GPIO_PORT,LED2_PIN)
#define LED2_OFF		digitalHi(LED2_GPIO_PORT,LED2_PIN)
#define LED2_ON			digitalLo(LED2_GPIO_PORT,LED2_PIN)
                    
//黑(全部关闭)
#define LED_RGBOFF	\\
        LED1_OFF;\\
        LED2_OFF
</code></pre>
</blockquote>
</li>
</ul>
<p>大概就是这样。</p>
<h2>1.5 总结</h2>
<p>关于GPIO的分析和HAL库的配置大概就是这样。与三极管，实现控制大功率电路通断。</p>
<p><code>输入功能</code>可以实现检测外部电平、读取引脚状态、采集模拟信号等功能。</p>
<p>下面对GPIO基本框图进行分析，了解GPIO主要的工作原理。</p>
<blockquote>
<p>过一遍理解就可，有个印象</p>
</blockquote>
<h2>1.6 GPIO基本框图</h2>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/768974d0_20230106151230.png" alt="768974d0_20230106151230.png" loading="lazy" decoding="async">
虽然标注的有点花花绿绿（）但是大致上可以分为三个部分：</p>
<ul>
<li>紫色为引脚与外部设备连接的端口。</li>
<li>以蓝色箭头为主线的一串冷色相关的，为输入模式相关的电路。</li>
<li>以红色箭头为主线的一串暖色相关的，为输出模式相关的电路。</li>
</ul>
<hr>
<p>首先是紫色的<code>保护二极管与上下拉电阻</code>。</p>
<p>引脚电压高于 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>V</mi><mrow><mi>D</mi><mi>D</mi></mrow></msub></mrow><annotation encoding="application/x-tex">V_{DD}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.83333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.22222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.32833099999999993em;"><span style="top:-2.5500000000000003em;margin-left:-0.22222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.02778em;">D</span><span class="mord mathnormal mtight" style="margin-right:0.02778em;">D</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> ，上方二极管导通。
引脚电压低于 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>V</mi><mrow><mi>S</mi><mi>S</mi></mrow></msub></mrow><annotation encoding="application/x-tex">V_{SS}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.83333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.22222em;">V</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.32833099999999993em;"><span style="top:-2.5500000000000003em;margin-left:-0.22222em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.05764em;">S</span><span class="mord mathnormal mtight" style="margin-right:0.05764em;">S</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> ，下方二极管导通。</p>
<p>这样就可以防止不正常的电压引入芯片导致芯片烧毁。但要注意，纵使有这样的保护也不能直接外接大功率驱动器件。</p>
<hr>
<p>其次是红色的<code>输出模式</code>这一条线，从左往右看。</p>
<p>由<code>输出数据寄存器GPIOx_ODR</code>开始，单片机可以对该寄存器修改值，从而给输出控制一个信号。
除此之外对<code>置位/复位寄存器 GPIOx_BSRR</code>的值进行修改也可以影响”输出数据寄存器“的值。</p>
<p>由这两个寄存器给出信号之后，通过一个开关接入输出控制。该开关可以控制是由”输出数据寄存器“还是由其他片上外设作为”输出源“。</p>
<blockquote>
<p>例如要使用串口的时候，需要一个通讯发送引脚的时候，就可以将某个GPIO引脚配置为串口复用功能。</p>
</blockquote>
<p>最关键的是由P-MOS与N-MOS两个管子组成的单元电路。这个单元电路使得GPIO的输出模式有两个模式，分别是<code>推挽输出</code>和<code>开漏输出</code>。</p>
<p><code>推挽输出</code>中
输出源给高电平，经过反向，上方的P-MOS导通，下方的N-MOS关闭，对外输出高电平；
输出源给低电平，经过反向，上方N-MOS管关闭，上方P-MOS导通，对外输出低电平；</p>
<p><code>开漏输出</code>中，上方的P_MOS不工作
当N-MOS导通的时候对外输出为低电平（接地）；
当N-MOS关闭的时候对外为高阻态，正常使用的时候需要接上拉电阻；此时等效于开漏电路，具有“线与”特性，一般应用在I2C、SMBUS通讯等需要“线与”功能的总线电路中，或者需要输出电平不匹配的时候。</p>
<blockquote>
<p>比如需要输出 5 伏的高电平，就可以在外部接一个上拉电阻，上拉电源为 5 伏， 并且把GPIO设置为开漏模式，当输出高阻态时，由上拉电阻和电源向外输出 5 伏的电平。</p>
</blockquote>
<hr>
<p>最后是蓝色的<code>输入模式</code>这一条线，从右往左看。</p>
<p>通过引脚采集电压之后，首先通过上/下拉电阻，配置成上/下拉输入，随后接一个TTL肖特基触发器，进行模数转换。</p>
<p>最后将触发器给出的数字信号存储在“输入数据寄存器GPIOx_IDR”中，通过读取该寄存器就可以了解GPIO引脚的电平状态。</p>
<p>输入模式中的复用功能输入与复用功能输出类似，也只是不经过“输入数据寄存器”，直接连接其他的片上外设，让别的外设读取引脚状态。</p>
<blockquote>
<p>例如使用串口通讯，需要一个通讯接收引脚的时候，就可以将某个GPIO引脚配置为串口复用功能。此处与输出模式的复用功能输入所举的例子对应。</p>
</blockquote>
<p>模拟输入与输出的通道是当引脚需要做ADC/DAC的时候，需要用原始信号时所提供的通道。
<code>ADC</code>时需要采集原始的模拟信号，因此不经过触发器。
<code>DAC</code>时需要输出原始的模拟信号，因此不经过双MOS管的结构。</p>
<blockquote>
<p>A for analog, D for digital. ADC-模数转换，DAC数模转换。</p>
</blockquote>
<hr>
<p>至此基本将GPIO的原理框图进行了一遍梳理，下面为在HAL库中如何配置GPIO的一些记录。</p>
<h2>1.7 HAL库中GPIO的配置</h2>
<blockquote>
<p>本节例程参考野火的&lt;STM32 HAL库开发实战指南——F103系列&gt;使用固件库点亮LED一章</p>
</blockquote>
<p>首先明确一下软件上的层级关系：</p>
<p>LED灯的控制相关的代码不属于STM32HAL库的内容，一般将这样的控制代码封装在另外的文件中。本次例程中将文件名命名为<code>bsp_led.c</code>与<code>bsp_led.h</code>，这里的bsp是<code>Board Support Packet</code>的简写，即板级支持包。</p>
<blockquote>
<p>对bsp的个人理解：不同外设的控制代码。</p>
</blockquote>
<p>本次使用的开发板是<code>野火的F103-MINI 开发板</code>，下面是本次例程所涉及的硬件原理图：</p>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/c93a6652_20230111150900.png" alt="c93a6652_20230111150900.png" loading="lazy" decoding="async"></p>
<p>如图所示容易看出，若将这两个GPIO引脚设置为低电平即可点亮LED。</p>
<p>本次例程中关于引脚定义的宏：</p>
<blockquote>
<p>bsp_led.h</p>
</blockquote>
<pre><code class="language-c">//引脚定义
/*******************************************************/

#define LED1_PIN                  GPIO_PIN_2               
#define LED1_GPIO_PORT            GPIOC                    
#define LED1_GPIO_CLK_ENABLE()   __HAL_RCC_GPIOC_CLK_ENABLE()

#define LED2_PIN                  GPIO_PIN_3              
#define LED2_GPIO_PORT            GPIOC                      
#define LED2_GPIO_CLK_ENABLE()   __HAL_RCC_GPIOC_CLK_ENABLE()

/************************************************************/
</code></pre>
<pre><code class="language-c">/** 控制LED灯亮灭的宏，
	* LED低电平亮，设置ON=0，OFF=1
	* 若LED高电平亮，把宏设置成ON=1 ，OFF=0 即可
	*/
#define ON  GPIO_PIN_RESET
#define OFF GPIO_PIN_SET

/* 带参宏，可以像内联函数一样使用 */
#define LED1(a)	HAL_GPIO_WritePin(LED1_GPIO_PORT,LED1_PIN,a)

#define LED2(a)	HAL_GPIO_WritePin(LED2_GPIO_PORT,LED2_PIN,a)

/* 直接操作寄存器的方法控制IO */
#define	digitalHi(p,i)			{p-&gt;BSRR=i;}			              //设置为高电平
#define digitalLo(p,i)			{p-&gt;BSRR=(uint32_t)i &lt;&lt; 16;}		 //输出低电平
#define digitalToggle(p,i)		{p-&gt;ODR ^=i;}		            	//输出反转状态

/* 定义控制IO的宏 */
#define LED1_TOGGLE		digitalToggle(LED1_GPIO_PORT,LED1_PIN)
#define LED1_OFF		digitalHi(LED1_GPIO_PORT,LED1_PIN)
#define LED1_ON			digitalLo(LED1_GPIO_PORT,LED1_PIN)

#define LED2_TOGGLE		digitalToggle(LED2_GPIO_PORT,LED2_PIN)
#define LED2_OFF		digitalHi(LED2_GPIO_PORT,LED2_PIN)
#define LED2_ON			digitalLo(LED2_GPIO_PORT,LED2_PIN)

					
//黑(全部关闭)
#define LED_RGBOFF	\\
		LED1_OFF;\\
		LED2_OFF
</code></pre>
<p>此处控制LED亮灭的操作是直接向<code>BSRR</code>写入控制指令来实现的，对<code>BSRR</code>低 16 位 写 1 输出高电平，对<code>BSRR</code>高 16 位写 1 输出低电平。同时，对<code>ODR</code>某位进行异或操作可反转位的状态。</p>
<blockquote>
<p><code>BSRR</code>和<code>ODR</code>在前文详解GPIO框图的输出模式时候提到过
<code>BSRR</code>：置位/复位寄存器 GPIOx_BSRR，Bit Set/Reset Register
<code>ODR</code>：输出数据寄存器GPIOx_ODR，Output Data Register
<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/STM32%E4%B8%AD%E7%9A%84GPIO%E6%A1%86%E5%9B%BE%E8%A7%A3%E6%9E%90%E4%B8%8E%E8%BD%AF%E4%BB%B6%E9%85%8D%E7%BD%AE/32373744_20230111155258.png" alt="32373744_20230111155258.png" loading="lazy" decoding="async"></p>
</blockquote>
<blockquote>
<p>由<code>输出数据寄存器GPIOx_ODR</code>开始，单片机可以对该寄存器修改值，从而给输出控制一个信号。
除此之外对<code>置位/复位寄存器 GPIOx_BSRR</code>的值进行修改也可以影响”输出数据寄存器“的值。</p>
</blockquote>
<hr>
<p>下面是本次例程的配置GPIO编程要点：</p>
<ul>
<li>
<p><strong>使能GPIO端口时钟</strong> 要使用这个外设，首先得使能时钟，没什么说的。</p>
<blockquote>
<p>bsp_led.c</p>
</blockquote>
<pre><code class="language-c++">/*开启LED相关的GPIO外设时钟*/
LED1_GPIO_CLK_ENABLE();
LED2_GPIO_CLK_ENABLE();
</code></pre>
</li>
</ul>
<p>这里使能时钟用的函数是宏定义的名字，实际是用<code>__HAL_RCC_GPIOx_CLK_ENABLE()</code>这个函数。</p>
<blockquote>
<p>注意<code>GPIOx</code>改成实际的port口。
这里的GPIO时钟宏<code>__HAL_RCC_GPIOx_CLK_ENABLE()</code>是 STM32HAL库定义的GPIO端口时钟相关的宏，它的作用与<code>GPIO_PIN_x</code>这类宏类似，是用于指示寄存器位的，方便库函数使用。</p>
</blockquote>
<ul>
<li>
<p><strong>初始化GPIO目标引脚为推挽输出模式，配置GPIO初始化结构体</strong> 没有什么特殊需求，所以输出模式直接使用推挽输出模式</p>
<blockquote>
<p>bsp_led.c</p>
</blockquote>
<pre><code class="language-c++">/*选择要控制的GPIO引脚*/															   
GPIO_InitStruct.Pin = LED1_PIN;	

/*设置引脚的输出类型为推挽输出*/
GPIO_InitStruct.Mode = GPIO_MODE_OUTPUT_PP;  

/*设置引脚为上拉模式*/
GPIO_InitStruct.Pull = GPIO_PULLUP;

/*设置引脚速率为高速 */   
GPIO_InitStruct.Speed = GPIO_SPEED_FREQ_HIGH;
</code></pre>
</li>
</ul>
<p>这里配置了四个东西，分别是：
<code>GPIO_InitStruct.Pin</code>：pin号
<code>GPIO_InitStruct.Mode</code>：输出模式
<code>GPIO_InitStruct.Pull</code>：上下拉模式
<code>GPIO_InitStruct.Speed</code>：引脚速率 其中HAL库中配置输出模式：
推挽输出<code>GPIO_MODE_OUTPUT_PP</code>；
开漏输出<code>GPIO_MODE_OUTPUT_OD</code>；
复用推挽输出<code>GPIO_MODE_AF_PP</code>；
复用开漏输出<code>GPIO_MODE_AF_OD</code>；
……等等</p>
<blockquote>
<p>其中的简写全称记录如下：
PP for push-pull，推挽
OD for open-drain，开漏
AF for alternate function，复用功能
关于HAL库中GPIO初始化结构体成员变量的配置，考虑到本次例程的篇幅，现简单记录如上，后面有时间做一个总结。 下面是整个初始化函数的程序：</p>
</blockquote>
<blockquote>
<p>bsp_led.c</p>
</blockquote>
<pre><code class="language-c++">void LED_GPIO_Config(void)
{		
    /*定义一个GPIO_InitTypeDef类型的结构体*/
    GPIO_InitTypeDef  GPIO_InitStruct;

    /*开启LED相关的GPIO外设时钟*/
    LED1_GPIO_CLK_ENABLE();
    LED2_GPIO_CLK_ENABLE();

    /*设置引脚的输出类型为推挽输出*/
    GPIO_InitStruct.Mode  = GPIO_MODE_OUTPUT_PP;  

    /*设置引脚为上拉模式*/
    GPIO_InitStruct.Pull  = GPIO_PULLUP;

    /*设置引脚速率为高速 */   
    GPIO_InitStruct.Speed = GPIO_SPEED_FREQ_HIGH;

    /*调用库函数，使用上面配置的GPIO_InitStructure初始化GPIO*/
    /*选择要控制的GPIO引脚*/
    GPIO_InitStruct.Pin = LED1_PIN;	
    HAL_GPIO_Init(LED1_GPIO_PORT, &amp;GPIO_InitStruct);	

    /*选择要控制的GPIO引脚*/															   
    GPIO_InitStruct.Pin = LED2_PIN;	
    HAL_GPIO_Init(LED2_GPIO_PORT, &amp;GPIO_InitStruct);	

    /*关闭RGB灯*/
    LED_RGBOFF;
}
</code></pre>
<ul>
<li>
<p><strong>编写简单测试程序，控制GPIO引脚输出高低电平</strong> main函数</p>
<blockquote>
<p>main.c</p>
</blockquote>
<pre><code class="language-c++">int main(void)
{
    /* 系统时钟初始化成72 MHz */
    SystemClock_Config();

    /* LED 端口初始化 */
    LED_GPIO_Config();

    /* 控制LED灯 */
    while (1)
    {
        LED1( ON );			 // 亮 
        HAL_Delay(1000);
        LED1( OFF );		  // 灭
    
        LED2( ON );			// 亮 
        HAL_Delay(1000);
        LED2( OFF );		  // 灭  
    }
}
</code></pre>
<blockquote>
<p>控制LED使用的宏定义</p>
<pre><code class="language-c++">/* 直接操作寄存器的方法控制IO */
#define	digitalHi(p,i)			{p-&gt;BSRR=i;}			              //设置为高电平
#define digitalLo(p,i)			{p-&gt;BSRR=(uint32_t)i &lt;&lt; 16;}		 //输出低电平
#define digitalToggle(p,i)		{p-&gt;ODR ^=i;}		            	//输出反转状态


/* 定义控制IO的宏 */
#define LED1_TOGGLE		digitalToggle(LED1_GPIO_PORT,LED1_PIN)
#define LED1_OFF		digitalHi(LED1_GPIO_PORT,LED1_PIN)
#define LED1_ON			digitalLo(LED1_GPIO_PORT,LED1_PIN)

#define LED2_TOGGLE		digitalToggle(LED2_GPIO_PORT,LED2_PIN)
#define LED2_OFF		digitalHi(LED2_GPIO_PORT,LED2_PIN)
#define LED2_ON			digitalLo(LED2_GPIO_PORT,LED2_PIN)
                    
//黑(全部关闭)
#define LED_RGBOFF	\\
        LED1_OFF;\\
        LED2_OFF
</code></pre>
</blockquote>
</li>
</ul>
<p>大概就是这样。</p>
<h2>1.8 总结</h2>
<p>关于GPIO的分析和HAL库的配置大概就是这样。</p>
`;export{e as default};