---
title: "向搜索引擎提交hexo站点sitemap"
description: "为自己的站点创建 sitemap，并通过搜索引擎提供的后台工具进行提交，可以增强个人网站的曝光率。这里简单记录一下 hexo 要如何生成 sitemap，并提交到各大搜索引擎上。"
slug: e620710b2f05
publishDate: "2022-12-11T17:58:00+08:00"
tags: ["life", "blog"]
---
# 向搜索引擎提交hexo站点sitemap

## 简介

为自己的站点创建sitemap，并通过搜索引擎提供的后台工具进行提交，可以增强个人网站的曝光率。这里简单记录一下hexo要如何生成sitemap，并提交到各大搜索引擎上。

## 生成sitemap

1. 进入到个人hexo博客`_config.yml`同级目录下，使用npm安装`hexo-generator-sitemap`以及`hexo-generator-baidu-sitemap`，命令如下

   ```shell
   npm install hexo-generator-sitemap --save
   npm install hexo-generator-baidu-sitemap --save
   ```

2. 安装完成后，编辑博客的配置文件`_config.yml`，加入以下内容

   ```yaml
   # For generating google / bing / baidu sitemap↓
   Plugins:
   - hexo-generator-sitemap
   - hexo-generator-baidu-sitemap
   
   baidusitemap:
     path: baidusitemap.xml # 百度用的sitemap生成在public根目录的此文件内
   sitemap:
     path: sitemap.xml # 其他sitemap生成在public根目录的此文件内
   ```

<!-- more -->
3. 回到个人博客根目录，执行`hexo g -d` 生成并部署（threegates是部署在github-pages上的），观察到以下输出则为生成成功

   ![命令数据结果](./image-20221211173054833.png "命令数据结果")

4. 等待github部署完成后，访问个人博客站点`url/sitemap.xml`能访问到对应xml内容即生成成功



## 提交sitemap

几大常用搜索引擎对应的站点管理员后台，提交sitemap位置如下：

1. Google：[Google Search Console](https://search.google.com/search-console) 需要先注册自己的站点资源，提交位置如下

   ![image-20221211173607448](./image-20221211173607448.png "image-20221211173607448")

2. Bing：[Webmaster Tools](https://www.bing.com/webmasters/) 同上，提交位置在

   ![image-20221211173724782](./image-20221211173724782.png "image-20221211173724782")

3. 百度：[搜索资源平台](https://ziyuan.baidu.com/linksubmit/index) 使用的是**普通收录**下的sitemap方法，也类似上面两种，填写xml文件地址即可

   ![image-20221211173911628](./image-20221211173911628.png "image-20221211173911628")



## 结语

threegates的sitemap已经上传到上述几个搜索平台上了，未来几天会关注一下搜索得到的结果如何，如果有不错的结果再到这篇博客里同步一下。