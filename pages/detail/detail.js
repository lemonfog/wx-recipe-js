// pages/recipe/detail.js
import { fetch } from "../../utils/fetch"; 
Page({
  data: {},
  onLoad(options) {
    this.setData({
      id: parseInt(options.id),
      name: options.name,
    });
  },
  onReady() {
    this.fetch();
  },
  async fetch() {
    const data = await fetch("getRecipeDetail", { id: this.data.id });
    data.list.pic = data.list.pic.replace('http:','https:')
    data.list.process.forEach((i,index)=> data.list.process[index].pic = i.pic.replace('http:','https:'))
    this.setData(data.list);
  },
});
