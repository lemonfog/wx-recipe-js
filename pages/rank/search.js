// pages/rank/search.js
import { fetch } from "../../utils/fetch";
Page({
  data: {
    top: [],
    more: [],
  },
  onReady() {
    fetch("hotSearch", { pageSize: 15 }).then((res) => {
      const top = res.list.slice(0, 3).map((i) => ({
        id: i.id,
        name: i.name,
        pic: i.pic.replace('http:','https:'),
      }));
      const more = res.list.slice(3).map((i) => ({
        id: i.id,
        name: i.name,
        pic: i.pic.replace('http:','https:'),
        shicai: i.material.map((j) => j.mname).join("、"),
      }));
      this.setData({ top, more });
    });
  },
  goto({ mark }) {
    if (!mark.id) return;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${mark.id}&name=${mark.name}`,
    });
  },
});
