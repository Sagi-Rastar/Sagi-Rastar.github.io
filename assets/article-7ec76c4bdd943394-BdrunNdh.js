var e=`<h1>1 前言</h1>
<p>根据上一篇博客<a href="https://sagi-rastar.github.io/2023/11/10/%E3%80%90%E5%BB%BA%E7%AB%99%E8%BF%87%E7%A8%8B%E3%80%91%E5%85%B3%E4%BA%8E%E6%88%91%E4%BD%BF%E7%94%A8obsidian%E5%8A%A0hexo%E9%83%A8%E7%BD%B2%E4%B8%AA%E4%BA%BA%E5%8D%9A%E5%AE%A2%E7%9A%84%E8%BF%87%E7%A8%8B/">【建站过程】关于我使用obsidian加hexo部署个人博客的过程</a> ，目前我的个人站点已经有了一个比较舒服的以文字为主的工作流，接下来就是分享图片的工作流了。</p>
<h1>2 搭建方案</h1>
<p>通过查阅和参考其他大佬们的博客，发现hexo5有的一个功能 <code>注入代码</code> 是一个不错的方案。本次初步实现图集瀑布流的功能主要参考了<a href="https://4dtree.github.io/2022/06/21/Hexo-Fluid%E4%B8%BB%E9%A2%98%E6%B7%BB%E5%8A%A0%E7%9B%B8%E5%86%8C%E5%8A%9F%E8%83%BD/">@四维树大佬的这篇博客</a> 受益匪浅，感谢！</p>
<p>其中，对于 <code>scripts</code> 文件夹，如果之前没有使用过hexo注入代码功能的朋友，可能会感到疑惑，可以先去<a href="https://hexo.fluid-dev.com/docs/advance/#hexo-%E6%B3%A8%E5%85%A5%E4%BB%A3%E7%A0%81">官方文档</a> 了解一下注入代码的功能：</p>
<blockquote>
<p>Hexo 注入代码的方法：<em>编写注入代码，需要在博客的根目录下创建 <code>scripts</code> 文件夹，然后在里面任意命名创建一个 js 文件即可。</em></p>
</blockquote>
<p>主要的过程在这位大佬的博客里面叙述的非常详细，此处就不重造轮子，重点记录一下后面添加图片以及站点显示的一些文本如何对应源代码设置：
<img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/hexo-fluid%E4%B8%BB%E9%A2%98%E6%B7%BB%E5%8A%A0%E5%9B%BE%E9%9B%86%E7%80%91%E5%B8%83%E6%B5%81%E5%8A%9F%E8%83%BD/755a6108_image-20231111164045874.png" alt="755a6108_image-20231111164045874.png" loading="lazy" decoding="async"></p>
<ol>
<li>导航栏的显示，考虑多语言修改</li>
</ol>
<pre><code class="language-yml"># file: &quot;/_config.fluid.yml&quot;
menu:
\xA0 \xA0 - { key: &quot;home&quot;, link: &quot;/&quot;, icon: &quot;iconfont icon-home-fill&quot; }
\xA0 \xA0 - { key: &quot;archive&quot;, link: &quot;/archives/&quot;, icon: &quot;iconfont icon-archive-fill&quot; }
\xA0 \xA0 - { key: &quot;category&quot;, link: &quot;/categories/&quot;, icon: &quot;iconfont icon-category-fill&quot; }
\xA0 \xA0 - { key: &quot;tag&quot;, link: &quot;/tags/&quot;, icon: &quot;iconfont icon-tags-fill&quot; }
\xA0 \xA0 - { key: &quot;about&quot;, link: &quot;/about/&quot;, icon: &quot;iconfont icon-user-fill&quot; }
\xA0 \xA0 - { key: &quot;links&quot;, link: &quot;/links/&quot;, icon: &quot;iconfont icon-link-fill&quot; }
\xA0 \xA0 - { key: &quot;pic&quot;, link: &quot;/pic/&quot;, icon: &quot;iconfont icon-images&quot; } # 此处
</code></pre>
<pre><code class="language-yml"># file: &quot;/node_modules/hexo-theme-fluid/languages/zh-CN.yml&quot;
pic:
\xA0 menu: '图集'
\xA0 title: '图集'
\xA0 subtitle: '图集'
</code></pre>
<ol>
<li>页面打字机效果主标题</li>
</ol>
<pre><code class="language-yaml"># file: &quot;source/pic/index.md&quot;
---
title: 图集 # 此处
date: 2023-11-11 15:59:01
layout: pic
---
</code></pre>
<p><img src="https://cdn.jsdelivr.net/gh/Sagi-Rastar/SagiImg@main/img/hexo-fluid%E4%B8%BB%E9%A2%98%E6%B7%BB%E5%8A%A0%E5%9B%BE%E9%9B%86%E7%80%91%E5%B8%83%E6%B5%81%E5%8A%9F%E8%83%BD/532710b4_image-20231111165046333.png" alt="532710b4_image-20231111165046333.png" loading="lazy" decoding="async"></p>
<ol>
<li>图集分类</li>
<li>图片名称都是本地路径下的文件夹与文件名</li>
</ol>
<h1>3 结语</h1>
<p>感谢大佬们的博客，此次实现图片瀑布流的过程十分迅速。后期对于显示效果上的优化以及图片的丰富，可以之后再次参考一下大佬们的源代码：</p>
<ul>
<li>scripts/createPhotoList.js ：获取图片信息</li>
<li>source/pic/index.md ：设置容器样式</li>
<li>source/js/photoWall.js ：绘制图片容器</li>
<li>scripts/injector.js ：注入代码</li>
</ul>
`;export{e as default};