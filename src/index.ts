import TestButton from './components/test-button.vue';

// 导出组件供用户使用
export { TestButton };

// 也可以导出一个 install 函数供 Vue.use() 使用
export default {
  install: (app: any) => {
    app.component(app.name, TestButton);
  }
}