'use strict';

/**
 * 从文章内容中提取第一张图片地址
 * 优先级：front-matter.cover > thumbnail > photos > 正文首图
 */
function extractImage(post) {
  if (post.cover) return post.cover;
  if (post.thumbnail) return post.thumbnail;
  if (post.photos && post.photos.length) {
    var p = post.photos[0];
    return Array.isArray(p) ? p[0] : p;
  }
  var content = post.content || '';
  if (post.more) content = post.more;
  var m = content.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : '';
}

/**
 * 还原 HTML 实体（如 &amp; -> &）。
 * 正文里的图片地址可能已被 Markdown 转义过，若再经模板转义会出现 &amp;amp; 双重转义。
 */
function decodeEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&#38;/g, '&');
}

/**
 * EJS 模板可用的图片助手
 */
hexo.extend.helper.register('post_image', function (post) {
  var img = decodeEntities(extractImage(post));
  return img ? this.url_for(img) : '';
});

/**
 * 生成纯文本摘要：去除 style/script 块与 HTML 标签，
 * 避免把文章的 CSS/JS 当作列表摘要显示。
 */
function plainExcerpt(post, length) {
  var len = length || 120;
  var source = post.excerpt || post.content || '';
  var text = String(source)
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > len ? text.slice(0, len) + '…' : text;
}

hexo.extend.helper.register('post_excerpt', function (post, length) {
  return plainExcerpt(post, length);
});

/**
 * 取分类/标签名称列表（Hexo 的 categories/tags 为 Query 对象）
 */
function nameList(query) {
  if (!query || typeof query.map !== 'function') return [];
  try {
    return query.map(function (item) { return item.name; });
  } catch (e) {
    return [];
  }
}

function sharedCount(currentNames, otherNames) {
  var n = 0;
  for (var i = 0; i < otherNames.length; i++) {
    if (currentNames.indexOf(otherNames[i]) !== -1) n++;
  }
  return n;
}

/**
 * 「猜你喜欢」相关文章（仿 Hexo 相关文章插件）：
 *  1. 按共享标签(权重 5)、共享分类(权重 3)计算相关性得分；
 *  2. 得分相同时，优先推荐发布日期与当前文章最接近的（时间邻近）；
 *  3. 仍相同时按日期倒序，保证结果稳定且每篇文章各不相同。
 */
hexo.extend.helper.register('related_posts', function (current, count) {
  var limit = count || 5;
  if (!current) return [];

  var catNames = nameList(current.categories);
  var tagNames = nameList(current.tags);
  var currentTime = current.date ? current.date.valueOf() : 0;

  var candidates = [];
  this.site.posts.each(function (post) {
    if (post.path === current.path) return;
    var time = post.date ? post.date.valueOf() : 0;
    candidates.push({
      post: post,
      score: sharedCount(catNames, nameList(post.categories)) * 3 +
             sharedCount(tagNames, nameList(post.tags)) * 5,
      dist: Math.abs(time - currentTime),
      time: time
    });
  });

  candidates.sort(function (a, b) {
    if (b.score !== a.score) return b.score - a.score;
    if (a.dist !== b.dist) return a.dist - b.dist;
    return b.time - a.time;
  });

  return candidates.slice(0, limit).map(function (item) { return item.post; });
});

/**
 * 自动生成 /search/ 搜索页（若站点未手动创建同名页面）
 */
hexo.extend.generator.register('school_search_page', function (locals) {
  var hasPage = locals.pages.some(function (p) {
    return p.path.replace(/index\.html$/, '') === 'search/';
  });
  if (hasPage) return;

  return {
    path: 'search/index.html',
    layout: 'search',
    data: {
      title: '搜索',
      path: 'search/index.html',
      __search__: true
    }
  };
});

/**
 * 生成 /search.json 供本地搜索页使用
 */
hexo.extend.generator.register('school_search_json', function (locals) {
  var posts = locals.posts.sort('-date').toArray().map(function (post) {
    var img = extractImage(post);
    var categories = post.categories ? post.categories.map(function (c) { return c.name; }) : [];
    var categoryLinks = post.categories ? post.categories.map(function (c) {
      return { name: c.name, path: c.path || '' };
    }) : [];
    return {
      title: post.title,
      url: post.permalink,
      date: post.date.format('YYYY-MM-DD'),
      categories: categories,
      categoryLinks: categoryLinks,
      tags: post.tags ? post.tags.map(function (t) { return t.name; }) : [],
      image: img ? decodeEntities(img) : '',
      excerpt: plainExcerpt(post, 200)
    };
  });

  return {
    path: 'search.json',
    data: JSON.stringify(posts)
  };
});
