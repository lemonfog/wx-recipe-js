// pages/index/index.js
Page({
  data: {},
  onReady(){
    this.setData({
      animation1:this.animation(100,800),
      animation2:this.animation(200,800),
      animation3:this.animation(300,800),
    }) 
  },
  gosearch: () => {
    wx.navigateTo({
      url: "/pages/search/search",
    });
  },
  animation(delay,duration){
    const animation = wx.createAnimation({
      duration,
      delay,
      timingFunction:'ease-in-out',
      transformOrigin:'0 0'
    })
    // animation.opacity(0).scale(0).step({duration:0,timingFunction:'step-start'})
    animation.opacity(1).scale(1).step()
    return animation.export()
  }, 
});
