'use strict';

const pagination = require('hexo-pagination');

hexo.extend.generator.register('index', function (locals) {
  const config = this.config;
  const themeConfig = (this.theme && this.theme.config) || (hexo.theme && hexo.theme.config) || {};
  const excluded = Array.isArray(themeConfig.home_exclude_categories)
    ? themeConfig.home_exclude_categories
    : ['人物'];
  const indexConfig = config.index_generator || {};
  const orderBy = indexConfig.order_by || '-date';
  const perPage = indexConfig.per_page !== undefined
    ? indexConfig.per_page
    : (config.per_page !== undefined ? config.per_page : 10);

  const posts = locals.posts
    .filter(post => !post.categories.some(category => excluded.indexOf(category.name) !== -1))
    .sort(orderBy);

  posts.data.sort((a, b) => (b.sticky || 0) - (a.sticky || 0));

  const paginationDir = indexConfig.pagination_dir || config.pagination_dir || 'page';
  const path = indexConfig.path || '';

  return pagination(path, posts, {
    perPage,
    layout: indexConfig.layout || ['index', 'archive'],
    format: paginationDir + '/%d/',
    data: {
      __index: true
    }
  });
});
