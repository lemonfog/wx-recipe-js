// pages/all/all.ts
import { fetch } from "../../utils/fetch";
var catelist = {};
Page({
  data: {
    cates: [
      { name: "口味", id: 390 },
      { name: "场景", id: 561 },
      { name: "主题", id: 752 },
      { name: "小吃", id: 269 },
      { name: "菜品", id: 301 },
      { name: "菜系", id: 223 },
      { name: "体质", id: 213 },
      { name: "疾病", id: 144 },
      { name: "人群", id: 113 },
    ],
    active: 0,
    list: [],
  },
  onReady() {
    this.click({ mark: { id: 390 } });
  },
  goto({ mark }) {
    if (!mark.id) return;
    wx.navigateTo({
      url: `/pages/list/list?id=${mark.id}&name=${mark.name}`,
    });
  },
  click({ mark }) {
    const id = parseInt(mark.id);
    if (!id) return;
    if (this.data.active == id) return;
    this.setData({ active: id });
    const list = catelist[id];
    if (list) return this.setData({ list });
    fetch("getCateList", { parentId: id }).then((res) => {
      catelist[id] = res.list;
      this.setData({ list: res.list });
    });
  },
});
