// pages/list/list.js
import { map } from "../../utils/util";
import { fetch } from "../../utils/fetch";
Page({
  onLoad(options) {
    this.setData({
      id: parseInt(options.id),
      name: options.name,
    });
  },
  onReady() {
    this.fetch(true);
  },
  data: {
    id: 0,
    name: "",
    loading: false,
    list: [],
    page: 1,
    pageSize: 10,
    hasMore: true,
  },
  goto({ mark }) {
    if (!mark.id) return;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${mark.id}&name=${mark.name}`,
    });
  },
  async fetch(refresh) {
    this.setData({ loading: true });
    const data = await fetch("getCateRecipeList", {
      classId: this.data.id,
      page: this.data.page,
      pageSize: this.data.pageSize,
    }).finally(() => this.setData({ loading: false }));
    const list = map(
      data.list.data,
      (i) => ({ id: i.id, name: i.name, pic: i.pic.replace('http:','https:') }),
    );
    this.setData({
      page: this.data.page + 1,
      hasMore: list.length == this.data.pageSize,
      list: refresh ? list : [...this.data.list, ...list],
    });
  },
  onRefresh() {
    if (this.data.loading) return;
    this.setData({ page: 1, hasMore: true }, () => this.fetch(true));
  },
  onScrollToLower() {
    if (this.data.loading || !this.data.hasMore) return;
    this.fetch();
  },
});
