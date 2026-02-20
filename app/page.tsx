'use client';

import { useState } from 'react';
import { FileText, AlertTriangle, CheckCircle, RefreshCw, Copy } from 'lucide-react';

const civilCodeKeyPoints = [
  { article: '第465条', title: '合同定义', content: '合同是民事主体之间设立、变更、终止民事法律关系的协议' },
  { article: '第469条', title: '合同形式', content: '当事人订立合同，可以采用书面形式、口头形式或者其他形式' },
  { article: '第470条', title: '合同主要条款', content: '合同的内容由当事人约定，一般包括：当事人的姓名或名称、标的、数量、质量、价款、履行期限、地点和方式、违约责任、解决争议的方法' },
  { article: '第471条', title: '合同订立方式', content: '当事人订立合同，可以采取要约、承诺方式或者其他方式' },
  { article: '第483条', title: '合同成立时间', content: '承诺生效时合同成立，但是法律另有规定或者当事人另有约定的除外' },
  { article: '第485条', title: '书面形式', content: '书面形式是合同书、信件、电报、电传、传真等可以有形地表现所载内容的形式' },
  { article: '第486条', title: '格式条款', content: '格式条款是当事人为了重复使用而预先拟定，并在订立合同时未与对方协商的条款' },
  { article: '第497条', title: '格式条款无效', content: '提供格式条款一方不合理地免除或者减轻其责任、加重对方责任、限制对方主要权利，或者提供格式条款一方排除对方主要权利的，该条款无效' },
  { article: '第502条', title: '合同生效', content: '依法成立的合同，自成立时生效，但是法律另有规定或者当事人另有约定的除外' },
  { article: '第506条', title: '免责条款无效', content: '合同中的下列免责条款无效：(一)造成对方人身损害的；(二)因故意或者重大过失造成对方财产损失的' },
  { article: '第507条', title: '违约责任', content: '当事人不履行合同义务或者履行合同义务不符合约定的，应当承担继续履行、采取补救措施或者赔偿损失等违约责任' },
  { article: '第543条', title: '合同变更', content: '当事人协商一致，可以变更合同' },
  { article: '第562条', title: '合同解除', content: '当事人协商一致，可以解除合同' },
  { article: '第563条', title: '法定解除', content: '当事人一方可以解除合同的情形：不可抗力、预期违约、根本违约、迟延履行、 其他违约行为' },
  { article: '第584条', title: '损害赔偿', content: '当事人一方不履行合同义务或者履行合同义务不符合约定，造成对方损失的，损失赔偿额应当相当于因违约所造成的损失' },
  { article: '第585条', title: '违约金', content: '约定的违约金低于造成的损失的，人民法院或者仲裁机构可以根据当事人的请求予以增加' },
  { article: '第586条', title: '定金', content: '定金的数额由当事人约定；但是，不得超过主合同标的额的20%，超过部分不产生定金的效力' },
];

export default function Home() {
  const [contractText, setContractText] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeContract = async () => {
    if (!contractText.trim()) return;
    
    setLoading(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const risks = [
      { level: 'high', title: '缺少违约责任条款', article: '第507条', suggestion: '建议添加违约责任条款，明确违约金或赔偿方式' },
      { level: 'medium', title: '格式条款可能无效', article: '第497条', suggestion: '检查是否存在不合理免除责任的格式条款' },
      { level: 'low', title: '建议明确交付期限', article: '第509条', suggestion: '建议明确具体交付时间和方式' },
    ];
    
    const suggestions = [
      { type: 'add', content: '添加争议解决条款，约定仲裁或诉讼管辖' },
      { type: 'add', content: '明确不可抗力条款及处理方式' },
      { type: 'improve', content: '补充合同变更和解除的具体条件' },
    ];
    
    setAnalysis({ risks, suggestions });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <FileText className="w-8 h-8 text-blue-600" />
            民法典合同审查系统
          </h1>
          <p className="text-slate-500 mt-1">基于《中华人民共和国民法典》的智能合同审查工具</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Input */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold mb-4">📝 输入合同文本</h2>
              <textarea
                className="w-full h-96 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-mono resize-none"
                placeholder="请粘贴合同文本...

示例：
甲方：XXX公司
乙方：XXX
签订日期：2024年1月1日

第一条 服务内容
甲方向乙方提供...

第二条 费用
合同总金额：10万元..."
                value={contractText}
                onChange={(e) => setContractText(e.target.value)}
              />
              <button
                onClick={analyzeContract}
                disabled={loading || !contractText.trim()}
                className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    AI 分析中...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    开始审查
                  </>
                )}
              </button>
            </div>

            {/* Key Articles */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold mb-4">📚 民法典合同编重点条款</h2>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {civilCodeKeyPoints.map((item, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-blue-600">{item.article}</span>
                      <span className="font-medium text-slate-700">{item.title}</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Results */}
          <div className="space-y-4">
            {analysis ? (
              <>
                {/* Risks */}
                <div className="bg-white rounded-xl shadow-sm border p-6">
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    风险分析
                  </h2>
                  <div className="space-y-4">
                    {analysis.risks.map((risk: any, i: number) => (
                      <div key={i} className={`p-4 rounded-lg border-l-4 ${
                        risk.level === 'high' ? 'bg-red-50 border-red-500' :
                        risk.level === 'medium' ? 'bg-orange-50 border-orange-400' :
                        'bg-yellow-50 border-yellow-400'
                      }`}>
                        <div className="flex items-start justify-between">
                          <div>
                            <span className={`text-xs font-bold px-2 py-1 rounded ${
                              risk.level === 'high' ? 'bg-red-100 text-red-700' :
                              risk.level === 'medium' ? 'bg-orange-100 text-orange-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {risk.level === 'high' ? '高风险' : risk.level === 'medium' ? '中风险' : '低风险'}
                            </span>
                            <h3 className="font-medium mt-2">{risk.title}</h3>
                            <p className="text-sm text-slate-600 mt-1">引用法条：{risk.article}</p>
                          </div>
                        </div>
                        <p className="text-sm text-slate-700 mt-2 bg-white/50 p-2 rounded">
                          💡 {risk.suggestion}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggestions */}
                <div className="bg-white rounded-xl shadow-sm border p-6">
                  <h2 className="text-lg font-semibold mb-4">💡 修改建议</h2>
                  <div className="space-y-3">
                    {analysis.suggestions.map((s: any, i: number) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                        <span className={`text-xs font-bold px-2 py-1 rounded ${
                          s.type === 'add' ? 'bg-green-200 text-green-800' : 'bg-blue-200 text-blue-800'
                        }`}>
                          {s.type === 'add' ? '新增' : '完善'}
                        </span>
                        <p className="text-sm text-slate-700">{s.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
                <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">请在左侧输入合同文本</p>
                <p className="text-sm text-slate-400 mt-2">AI 将基于民法典进行分析</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="text-center py-8 text-slate-400 text-sm">
        <p>基于《中华人民共和国民法典》(2021年1月1日实施)</p>
      </footer>
    </div>
  );
}
