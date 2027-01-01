import {
  BasicTool,
  DialogHelper,
  FilePickerHelper,
  makeHelperTool,
  MenuManager,
  ProgressWindowHelper,
  UITool,
  unregister,
} from "zotero-plugin-toolkit";
import { config } from "../../package.json";

export { createZToolkit };

class MyToolkit extends BasicTool {
  UI = new UITool(this);
  Menu = new MenuManager(this);
  ProgressWindow = makeHelperTool(ProgressWindowHelper, this);
  Dialog = makeHelperTool(DialogHelper, this);
  FilePicker = makeHelperTool(FilePickerHelper, this);

  unregisterAll() {
    unregister(this);
  }
}

function createZToolkit() {
  const _ztoolkit = new MyToolkit();
  initZToolkit(_ztoolkit);
  return _ztoolkit;
}

function initZToolkit(_ztoolkit: ReturnType<typeof createZToolkit>) {
  _ztoolkit.basicOptions.log.prefix = `[${config.addonName}]`;
  // 临时开启调试日志：将下面两行的值改为 false 即可在所有环境中输出日志
  // _ztoolkit.basicOptions.log.disableConsole = false;
  // _ztoolkit.basicOptions.log.disableZLog = false;
  _ztoolkit.basicOptions.log.disableConsole = __env__ !== "development";
  _ztoolkit.basicOptions.log.disableZLog = __env__ !== "development";
  _ztoolkit.UI.basicOptions.ui.enableElementJSONLog = __env__ === "development";
  _ztoolkit.UI.basicOptions.ui.enableElementDOMLog = __env__ === "development";
  _ztoolkit.basicOptions.api.pluginID = config.addonID;
  _ztoolkit.ProgressWindow.setIconURI(
    "default",
    `chrome://${config.addonRef}/content/icons/favicon-sele.svg`,
  );
}
