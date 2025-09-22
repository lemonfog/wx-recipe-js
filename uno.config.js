import { defineConfig } from "unocss";
import presetWeapp from 'unocss-preset-weapp'
 
export default defineConfig({
  content: {
    filesystem: [
        'pages/**/*.wxml',
        'components/**/*.wxml'
      ],
  },
  presets: [
    presetWeapp({
      preflight: true,
      transformRules: {
        '.': '-',
        '%': '-',
        '[': '-',
        ']': '-',
        ':':'-',
        '#':'-',
        '/':'-',
      },
    })
  ],
  cli:{
    entry:[{
      patterns:['./components/**/*',"./pages/**/*"],
      outFile:'./unocss.wxss'
    }], 
  }, 
  // separators: '__',
})