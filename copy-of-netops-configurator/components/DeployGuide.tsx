
import React from 'react';
import { CloudUpload, Smartphone, Globe, Code } from 'lucide-react';

const DeployGuide: React.FC = () => {
  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto text-slate-200 pb-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
          <CloudUpload className="w-6 h-6" />
          如何保存并部署到手机?
        </h2>
        <p className="text-slate-400 mt-2">
          这个工具目前运行在临时的开发环境中。如果你想长期在手机上使用它，你需要将它“发布”到互联网上。不用担心，这是完全免费的。
        </p>
      </div>

      <div className="space-y-8">
        
        {/* Concept */}
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Globe className="text-indigo-400" />
            原理解释
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            你现在看到的这个工具是一个 <strong>网页源代码 (Source Code)</strong>。
            想要在手机上像 App 一样打开它，你需要把它放在一个服务器上。
            我们推荐使用 <strong>Vercel</strong> 或 <strong>Netlify</strong>，它们对个人开发者永久免费，而且速度很快。
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Code size={100} />
            </div>
            <span className="text-xs font-bold text-cyan-400 bg-cyan-950/30 px-2 py-1 rounded mb-3 inline-block">STEP 1</span>
            <h4 className="text-lg font-bold text-white mb-2">下载代码</h4>
            <p className="text-sm text-slate-400">
              通常在 AI 编程界面（如 StackBlitz, CodeSandbox 或 Bolt），右上角会有一个 <strong>"Download"</strong> 或 <strong>"Export"</strong> 按钮。
              <br/><br/>
              点击它，将整个项目下载为一个 ZIP 压缩包到你的电脑上。
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CloudUpload size={100} />
            </div>
             <span className="text-xs font-bold text-indigo-400 bg-indigo-950/30 px-2 py-1 rounded mb-3 inline-block">STEP 2</span>
            <h4 className="text-lg font-bold text-white mb-2">上传至 GitHub</h4>
            <p className="text-sm text-slate-400">
              1. 登录 github.com 注册一个账号。<br/>
              2. 创建一个新的 Repository (仓库)。<br/>
              3. 将解压后的文件上传进去。
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Globe size={100} />
            </div>
             <span className="text-xs font-bold text-emerald-400 bg-emerald-950/30 px-2 py-1 rounded mb-3 inline-block">STEP 3</span>
            <h4 className="text-lg font-bold text-white mb-2">在 Vercel 部署</h4>
            <p className="text-sm text-slate-400">
              1. 访问 vercel.com 并使用 GitHub 账号登录。<br/>
              2. 点击 "Add New Project"。<br/>
              3. 选择刚才创建的 GitHub 仓库。<br/>
              4. 点击 "Deploy"。
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Smartphone size={100} />
            </div>
             <span className="text-xs font-bold text-pink-400 bg-pink-950/30 px-2 py-1 rounded mb-3 inline-block">STEP 4</span>
            <h4 className="text-lg font-bold text-white mb-2">手机访问</h4>
            <p className="text-sm text-slate-400">
              Vercel 会给你一个类似 <code>your-app.vercel.app</code> 的网址。<br/><br/>
              复制这个网址发到手机微信，在 Safari 或 Chrome 中打开，然后“添加到主屏幕”，它就会变成一个独立 App 了！
            </p>
          </div>
        </div>

        {/* Temporary Solution */}
        <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-lg">
           <h4 className="text-yellow-400 font-bold mb-1 text-sm">💡 简单的临时方法</h4>
           <p className="text-xs text-yellow-200/70">
             如果你不想部署，只需保持当前这个 AI 对话页面开启，复制当前预览窗口顶部的 URL（如果平台支持公开预览链接），也可以临时在手机上访问。但建议按照上述步骤部署以获得永久使用权。
           </p>
        </div>

      </div>
    </div>
  );
};

export default DeployGuide;
