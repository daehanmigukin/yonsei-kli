/* Practice modes: vocab test (works offline from the guide data) and
   reading / listening / writing sets generated fresh by Claude or Gemini for each chapter.
   app.js calls PRACTICE.render(mode, ctx) when a practice tab is open. */
(function(){
"use strict";

// ---------- UI strings ----------
const P={
en:{
 modes:{guide:"Study guide",test:"Vocab test",read:"Reading",listen:"Listening",write:"Writing"},
 scope:"Words from",sc_ch:"This chapter",sc_upto:(a,b)=>`Chapters ${a}–${b}`,sc_level:l=>`All of ${l}급`,sc_missed:"Words I keep missing",
 sets:"Word lists",set_v:"Dialogue vocab",set_x:"Extended vocab",
 qtype:"Question type",q_mix:"Mixed",q_m2w:"Meaning → word",q_w2m:"Word → meaning",q_cloze:"Fill the blank (textbook sentences)",q_type:"Type the word",q_ai:"Fill the blank (new sentences by AI)",
 count:"Questions",all:"All",quit:"End test",start:"Start test",next:"Next",finish:"See results",check:"Check",
 correct:"Correct",wrong:"Not quite",answerWas:"Answer",typeHere:"Type the Korean word",hint:"Hint",iWasRight:"I was right, count it",
 result:(r,n)=>`${r} / ${n} correct`,missed:"Words to review",retryMissed:"Retry missed words",again:"New test",perfect:"No misses. 완벽!",
 noMissed:"No missed words yet. Take a test first.",tooFew:"Not enough words with these settings.",
 stats:(s,a)=>`${s} words tested so far · ${a}% correct`,resetStats:"Reset my history",resetAsk:"Reset your vocab test history on this device?",
 m2wQ:"Which word means this?",w2mQ:"What does this mean?",clozeQ:"Which word fits the blank?",typeQ:"Write the Korean word",
 qt:{main_idea:"Main idea",detail:"Detail",inference:"Inference",fill_blank:"Fill the blank",meaning:"Meaning",attitude:"Attitude"},qp:{numref:"the explanation refers to choices by number",multi:"two questions are merged into one",blank:"the blank isn't marked in the text",options:"the choices or the answer don't line up",type:"wrong question type",quote:"the quoted phrase isn't in the text",empty:"something is missing"},legacyNote:n=>`${n} question${n>1?"s":""} in this saved set ${n>1?"have":"has"} a problem from the older version.`,replaceBad:"Replace those questions",replacing:"Writing new questions…",droppedNote:n=>`${n} question${n>1?"s":""} failed the checks twice and ${n>1?"were":"was"} left out.`,flagged:"Problem:",savedSets:n=>`Saved sets (${n})`,retry:"Try this set again",del:"Delete set",delAsk:"Delete this saved set?",retryAsk:"Start this task again? Your answer and feedback on it will be cleared.",notTried:"not tried",draftSaved:"draft",libNote:n=>`Every set you generate is saved in this browser, up to ${n} per chapter and tab, so you can redo it for free.`,evicted:n=>n>1?`Browser storage was full, so the ${n} oldest saved sets were removed.`:"Browser storage was full, so the oldest saved set was removed.",provider:"AI for generating",p_anthropic:"Claude (Anthropic)",p_gemini:"Gemini (Google)",gemKey:"Gemini API key",gemNote:"Saved only in this browser, and sent only to generativelanguage.googleapis.com when you generate something. Usage is billed to, or counted against the limits of, that key's Google project.",gm_flash:"Gemini 3.8 Flash (recommended)",gm_argon:"Gemini 4 Argon (strongest, slower)",gm_lite:"Gemini 3.5 Flash-Lite (cheapest, fastest)",shTitle:"Shared library",shPass:"Class password",shName:"Your name (shown on sets you share)",shNote:"The password your class uses for the shared library. The server checks it, and it's saved only in this browser.",shAdmin:"Admin password (site owner only)",shForget:"Remove passwords",shChecking:"Checking…",shOk:"Shared library unlocked.",shBad:"That password didn't work.",shDown:"Couldn't reach the shared library.",shForbid:"Only the person who shared this set, or the site owner, can delete it.",shGone:"That set isn't in the shared library anymore.",shLocked:"Sets your classmates shared show up here once you enter the class password under Shared library.",shLoading:"Loading shared sets…",shNone:"No one has shared a set for this chapter yet.",sharedSets:n=>`Shared by classmates (${n})`,shOpen:"Open",shDelete:"Delete from shared library",shDelAsk:"Delete this set from the shared library for everyone?",share:"Share with class",shSharing:"Sharing…",shDone:"Shared. Classmates can open it now.",shAlready:"This set is already in the shared library.",shNeedName:"Add your name under Shared library first.",seed:b=>`Fill the shared library (${b})`,seedNote:n=>`Site owner only: makes one reading and one listening set for each of the ${n} chapters with your AI key, records the listening audio with your Google key, and shares them under your name. That’s up to ${2*n} generations plus voice for ${n} scripts. Chapters that already have a shared set are skipped, so you can stop and run it again.`,seedStop:"Stop",seedStopping:"Stopping after the current set…",seedChecking:"checking the shared library",seedNeedKey:"Add an AI key in AI settings first.",seedDone:(m,s,a)=>`Done: ${m} new, ${s} already there.${a?` ${a} listening sets have no audio because there’s no Google key.`:""}`,seedStopped:m=>`Stopped after ${m} new sets. Run it again to continue.`,seedFailed:m=>`Stopped after ${m} new sets because of an error. Run it again to continue.`,shAudio:"Playing the recording shared with this set.",shAudioErr:"The shared recording didn't load, so another voice is used.",shUpAudio:(i,n)=>`Uploading audio ${i}/${n}…`,shDoneAudio:"Shared with audio. Classmates can listen without any key.",shNoAudio:"Shared without audio. With a Google Text-to-Speech key in AI settings, Share with class uploads the audio too.",shAudioFail:"The audio didn't finish uploading. Press Share with class again to continue.",aiSettings:"AI settings",gkey:"Google Cloud Text-to-Speech API key (optional)",gkeyNote:"Gives the Listening tab natural Korean voices. Saved only in this browser, and sent only to texttospeech.googleapis.com when audio plays. Google bills that key's project once it goes past the monthly free amount.",voicesUsed:v=>`Voices: ${v}`,ttsErr:"The Google voice didn't work, so the browser voice is used instead.",loadingAudio:"Loading audio…",key:"Anthropic API key",keyNote:"Saved only in this browser, and sent only to api.anthropic.com when you generate something. Usage is billed to that key's account.",save:"Save",forget:"Remove keys",model:"Model",saved:"Saved",
 m_opus:"Claude Opus 5.5 (best Korean)",m_sonnet:"Claude Sonnet 5.5 (cheaper)",m_haiku:"Claude Haiku 5.5 (cheapest, fastest)",
 noKey:"Add an API key in AI settings to generate sets here. Without one, copy the prompt and paste it into a chat with Claude or Gemini.",
 generate:"Generate new set",generating:"Making a new set… this can take up to a minute.",copyPrompt:"Copy prompt for an AI chat",copied:"Copied. Paste it into a new chat with Claude or Gemini.",
 genre:"Text type",length:"Length",len_s:"Short",len_m:"Medium",len_l:"Long",any:"Surprise me",
 g_expo:"Explanatory text",g_news:"News article",g_column:"Opinion column",g_essay:"Personal essay",g_interview:"Interview",
 kind:"Type",l_dialogue:"Conversation",l_news:"News report",l_lecture:"Lecture",l_interview:"Interview",
 task:"Task",w_essay:"Essay (TOPIK Q54)",w_chart:"Describe data (TOPIK Q53)",w_fill:"Fill in sentences (TOPIK Q51–52)",
 checkAnswers:"Check answers",score:(r,n)=>`${r} / ${n} correct`,showTr:"Show translation",hideTr:"Hide translation",highlights:"Highlight chapter words",glossary:"Other words in the text",grammarUsed:"Grammar in this text",
 play:"▶ Play",stop:"■ Stop",speed:"Speed",script:"Show script",hideScript:"Hide script",plays:n=>`Played ${n}×`,
 noVoice:"This browser has no Korean text-to-speech voice, so the audio can't play here. You can still read the script.",
 yourAnswer:"Your answer",chars:(a,b)=>`${a}자 with spaces · ${b}자 without`,target:(a,b)=>`Aim for ${a}–${b}자`,minutes:m=>`about ${m} min`,timer:"Start timer",timerStop:"Stop timer",
 feedback:"Get feedback",feedbackLoading:"Reading your answer…",tips:"Tips",
 fbScore:"Estimated score",corrections:"Corrections",strengths:"What worked",improve:"To work on",corrected:"Your answer, corrected",modelAns:"Model answer",targetsUsed:"Chapter words and grammar you used",
 cat:{particle:"Particle",grammar:"Grammar",vocabulary:"Word choice",collocation:"Collocation",spelling:"Spelling",spacing:"Spacing",register:"Written style",structure:"Structure",content:"Content"},
 errKey:"The API key was rejected. Check it in AI settings.",errRate:"Too many requests right now. Wait a moment and try again.",errNet:"Couldn't reach the AI service. Check your connection.",errRefusal:"The AI declined this request. Try generating again.",errCut:"The answer got cut off. Try again.",errOther:"Something went wrong:",errCredit:"The API account has no credit left.",
 emptyHint:"Press Generate for a fresh set built from this chapter's theme, words and grammar.",newSentences:"New sentences each time, written by the AI.",needKey:"This needs an API key (AI settings, in the Reading tab).",
 vocab:"Chapter words",grammar:"Chapter grammar"
},
ja:{
 modes:{guide:"学習ガイド",test:"単語テスト",read:"読解",listen:"聞き取り",write:"作文"},
 scope:"出題範囲",sc_ch:"この課",sc_upto:(a,b)=>`第${a}〜${b}課`,sc_level:l=>`${l}級すべて`,sc_missed:"よく間違える単語",
 sets:"単語リスト",set_v:"会話語彙",set_x:"拡張語彙",
 qtype:"問題形式",q_mix:"ミックス",q_m2w:"意味 → 単語",q_w2m:"単語 → 意味",q_cloze:"空欄補充（教科書の例文）",q_type:"単語を書く",q_ai:"空欄補充（AIの新しい例文）",
 count:"問題数",all:"全部",quit:"テストをやめる",start:"テスト開始",next:"次へ",finish:"結果を見る",check:"答え合わせ",
 correct:"正解",wrong:"惜しい",answerWas:"正解",typeHere:"韓国語で入力",hint:"ヒント",iWasRight:"合っていた（正解にする）",
 result:(r,n)=>`${n}問中${r}問正解`,missed:"復習する単語",retryMissed:"間違えた単語をもう一度",again:"新しいテスト",perfect:"全問正解。완벽!",
 noMissed:"間違えた単語はまだありません。先にテストを受けてください。",tooFew:"この設定では単語が足りません。",
 stats:(s,a)=>`これまで${s}語をテスト · 正答率${a}%`,resetStats:"履歴をリセット",resetAsk:"この端末の単語テスト履歴をリセットしますか？",
 m2wQ:"この意味の単語は？",w2mQ:"この単語の意味は？",clozeQ:"空欄に入る単語は？",typeQ:"韓国語の単語を書いてください",
 qt:{main_idea:"主旨",detail:"内容一致",inference:"推論",fill_blank:"空欄補充",meaning:"意味",attitude:"態度"},qp:{numref:"解説が選択肢を番号で示している",multi:"2つの問題が1つに混ざっている",blank:"本文に空欄の印がない",options:"選択肢と正解が合わない",type:"問題の種類が違う",quote:"引用された語句が本文にない",empty:"内容が欠けている"},legacyNote:n=>`この保存済みセットの${n}問に、旧バージョンの問題があります。`,replaceBad:"その問題を作り直す",replacing:"新しい問題を作成中…",droppedNote:n=>`${n}問は2回とも検証に通らなかったので外しました。`,flagged:"問題点：",savedSets:n=>`保存したセット（${n}）`,retry:"このセットをもう一度",del:"セットを削除",delAsk:"この保存済みセットを削除しますか？",retryAsk:"この課題をやり直しますか？答えと添削は消えます。",notTried:"未挑戦",draftSaved:"下書き",libNote:n=>`作ったセットはこのブラウザに保存されます（課・タブごとに最大${n}件）。無料でやり直せます。`,evicted:n=>`ブラウザの保存容量がいっぱいだったので、古い保存セットを${n}件削除しました。`,provider:"生成に使うAI",p_anthropic:"Claude（Anthropic）",p_gemini:"Gemini（Google）",gemKey:"Gemini APIキー",gemNote:"このブラウザにだけ保存され、生成するときに generativelanguage.googleapis.com にだけ送信されます。料金や利用上限は、そのキーのGoogleプロジェクトに適用されます。",gm_flash:"Gemini 3.8 Flash（おすすめ）",gm_argon:"Gemini 4 Argon（最も高性能、遅め）",gm_lite:"Gemini 3.5 Flash-Lite（最も安く速い）",shTitle:"共有ライブラリ",shPass:"クラスのパスワード",shName:"名前（共有したセットに表示）",shNote:"共有ライブラリ用のクラスのパスワードです。確認はサーバーで行われ、このブラウザにだけ保存されます。",shAdmin:"管理者パスワード（サイトの持ち主のみ）",shForget:"パスワードを削除",shChecking:"確認中…",shOk:"共有ライブラリが使えるようになりました。",shBad:"パスワードが違います。",shDown:"共有ライブラリに接続できませんでした。",shForbid:"削除できるのは、このセットを共有した人かサイトの持ち主だけです。",shGone:"このセットはもう共有ライブラリにありません。",shLocked:"「共有ライブラリ」でクラスのパスワードを入れると、クラスメートが共有したセットがここに表示されます。",shLoading:"共有セットを読み込み中…",shNone:"この課で共有されたセットはまだありません。",sharedSets:n=>`クラスメートが共有（${n}）`,shOpen:"開く",shDelete:"共有ライブラリから削除",shDelAsk:"このセットを共有ライブラリから削除しますか？全員の一覧から消えます。",share:"クラスに共有",shSharing:"共有中…",shDone:"共有しました。クラスメートが開けます。",shAlready:"このセットはすでに共有ライブラリにあります。",shNeedName:"先に「共有ライブラリ」で名前を入れてください。",seed:b=>`共有ライブラリを埋める（${b}）`,seedNote:n=>`サイトの持ち主専用：あなたのAIキーで${n}課それぞれに読解と聞き取りを1セットずつ作り、聞き取りの音声をGoogleキーで録音して、あなたの名前で共有します。最大${2*n}回の生成と${n}本の音声です。すでに共有セットがある課は飛ばすので、途中で止めてもう一度実行できます。`,seedStop:"止める",seedStopping:"今のセットが終わったら止めます…",seedChecking:"共有ライブラリを確認中",seedNeedKey:"先にAI設定でAIキーを入れてください。",seedDone:(m,s,a)=>`完了：新規${m}件、既存${s}件。${a?`Googleキーがないので、聞き取り${a}件は音声なしです。`:""}`,seedStopped:m=>`新規${m}件で止めました。もう一度実行すると続きから始めます。`,seedFailed:m=>`エラーのため新規${m}件で止まりました。もう一度実行すると続きから始めます。`,shAudio:"このセットと一緒に共有された音声を再生しています。",shAudioErr:"共有された音声を読み込めなかったので、別の音声を使います。",shUpAudio:(i,n)=>`音声をアップロード中 ${i}/${n}…`,shDoneAudio:"音声付きで共有しました。クラスメートはキーなしで聞けます。",shNoAudio:"音声なしで共有しました。AI設定にGoogle Text-to-Speechキーを入れると、「クラスに共有」で音声もアップロードされます。",shAudioFail:"音声のアップロードが途中で止まりました。もう一度「クラスに共有」を押すと続きから再開します。",aiSettings:"AI設定",gkey:"Google Cloud Text-to-Speech APIキー（任意）",gkeyNote:"聞き取りタブで自然な韓国語音声が使えます。このブラウザにだけ保存され、再生するときに texttospeech.googleapis.com にだけ送信されます。月の無料枠を超えると、そのキーのプロジェクトにGoogleから請求されます。",voicesUsed:v=>`音声：${v}`,ttsErr:"Googleの音声が使えなかったので、ブラウザの音声で再生します。",loadingAudio:"音声を読み込み中…",key:"Anthropic APIキー",keyNote:"このブラウザにだけ保存され、生成するときに api.anthropic.com にだけ送信されます。料金はそのキーのアカウントに請求されます。",save:"保存",forget:"キーを削除",model:"モデル",saved:"保存しました",
 m_opus:"Claude Opus 5.5（韓国語が最も自然）",m_sonnet:"Claude Sonnet 5.5（安い）",m_haiku:"Claude Haiku 5.5（最も安く速い）",
 noKey:"ここで生成するにはAI設定でAPIキーを入れてください。キーがない場合は、プロンプトをコピーしてClaudeやGeminiのチャットに貼り付けてください。",
 generate:"新しく作る",generating:"作成中…最大1分ほどかかります。",copyPrompt:"AIチャット用プロンプトをコピー",copied:"コピーしました。ClaudeやGeminiの新しいチャットに貼り付けてください。",
 genre:"文章の種類",length:"長さ",len_s:"短い",len_m:"普通",len_l:"長い",any:"おまかせ",
 g_expo:"説明文",g_news:"新聞記事",g_column:"コラム",g_essay:"随筆",g_interview:"インタビュー",
 kind:"種類",l_dialogue:"会話",l_news:"ニュース",l_lecture:"講義",l_interview:"インタビュー",
 task:"課題",w_essay:"作文（TOPIK 54番）",w_chart:"資料の説明（TOPIK 53番）",w_fill:"文の完成（TOPIK 51・52番）",
 checkAnswers:"答え合わせ",score:(r,n)=>`${n}問中${r}問正解`,showTr:"訳を表示",hideTr:"訳を隠す",highlights:"この課の単語を強調",glossary:"本文のその他の単語",grammarUsed:"本文で使われた文法",
 play:"▶ 再生",stop:"■ 停止",speed:"速さ",script:"スクリプトを表示",hideScript:"スクリプトを隠す",plays:n=>`${n}回再生`,
 noVoice:"このブラウザには韓国語の音声合成がないため、ここでは再生できません。スクリプトは読めます。",
 yourAnswer:"あなたの答え",chars:(a,b)=>`空白込み${a}字 · 空白なし${b}字`,target:(a,b)=>`目安：${a}〜${b}字`,minutes:m=>`約${m}分`,timer:"タイマー開始",timerStop:"タイマー停止",
 feedback:"添削してもらう",feedbackLoading:"答えを読んでいます…",tips:"ヒント",
 fbScore:"推定点数",corrections:"添削",strengths:"よかった点",improve:"改善点",corrected:"添削後の文章",modelAns:"模範解答",targetsUsed:"使えたこの課の単語・文法",
 cat:{particle:"助詞",grammar:"文法",vocabulary:"語彙の選択",collocation:"コロケーション",spelling:"綴り",spacing:"分かち書き",register:"書き言葉",structure:"構成",content:"内容"},
 errKey:"APIキーが拒否されました。AI設定を確認してください。",errRate:"リクエストが多すぎます。少し待ってからもう一度試してください。",errNet:"AIサービスに接続できませんでした。接続を確認してください。",errRefusal:"AIがこのリクエストを断りました。もう一度生成してください。",errCut:"回答が途中で切れました。もう一度試してください。",errOther:"エラーが発生しました：",errCredit:"APIアカウントのクレジットが残っていません。",
 emptyHint:"「新しく作る」を押すと、この課のテーマ・単語・文法で新しい問題を作ります。",newSentences:"毎回AIが新しい例文を作ります。",needKey:"APIキーが必要です（読解タブのAI設定）。",
 vocab:"この課の単語",grammar:"この課の文法"
},
zh:{
 modes:{guide:"学习指南",test:"单词测试",read:"阅读",listen:"听力",write:"写作"},
 scope:"出题范围",sc_ch:"本课",sc_upto:(a,b)=>`第${a}–${b}课`,sc_level:l=>`${l}级全部`,sc_missed:"常错的单词",
 sets:"单词表",set_v:"会话词汇",set_x:"扩展词汇",
 qtype:"题型",q_mix:"混合",q_m2w:"词义 → 单词",q_w2m:"单词 → 词义",q_cloze:"填空（课本例句）",q_type:"写出单词",q_ai:"填空（AI 新例句）",
 count:"题数",all:"全部",quit:"结束测试",start:"开始测试",next:"下一题",finish:"查看结果",check:"检查",
 correct:"正确",wrong:"不太对",answerWas:"答案",typeHere:"输入韩语单词",hint:"提示",iWasRight:"我答对了，算正确",
 result:(r,n)=>`${n}题中答对${r}题`,missed:"需要复习的单词",retryMissed:"重做错题",again:"新测试",perfect:"全部答对。완벽!",
 noMissed:"还没有错题。请先做一次测试。",tooFew:"按当前设置单词不够。",
 stats:(s,a)=>`已测试${s}个单词 · 正确率${a}%`,resetStats:"重置记录",resetAsk:"要重置本设备上的单词测试记录吗？",
 m2wQ:"哪个单词是这个意思？",w2mQ:"这个单词是什么意思？",clozeQ:"哪个单词适合填入空格？",typeQ:"写出韩语单词",
 qt:{main_idea:"主旨",detail:"细节",inference:"推断",fill_blank:"填空",meaning:"含义",attitude:"态度"},qp:{numref:"解析用编号指代选项",multi:"两道题混在一起",blank:"文中没有空格标记",options:"选项和答案对不上",type:"题型不对",quote:"引用的句子不在文中",empty:"内容缺失"},legacyNote:n=>`这个已保存的题组中有${n}道题有旧版本的问题。`,replaceBad:"重新生成这些题",replacing:"正在生成新题…",droppedNote:n=>`有${n}道题两次都没通过检查，已去掉。`,flagged:"问题：",savedSets:n=>`已保存的题组（${n}）`,retry:"重做这个题组",del:"删除题组",delAsk:"要删除这个已保存的题组吗？",retryAsk:"要重做这个题目吗？你的答案和批改会被清除。",notTried:"未做",draftSaved:"草稿",libNote:n=>`生成的题组都会保存在这个浏览器里（每课每个页签最多${n}个），可以免费重做。`,evicted:n=>`浏览器存储空间已满，已删除${n}个最早保存的题组。`,provider:"用于生成的 AI",p_anthropic:"Claude（Anthropic）",p_gemini:"Gemini（Google）",gemKey:"Gemini API 密钥",gemNote:"只保存在这个浏览器里，生成时只发送到 generativelanguage.googleapis.com。费用和用量上限都按该密钥所在的 Google 项目计算。",gm_flash:"Gemini 3.8 Flash（推荐）",gm_argon:"Gemini 4 Argon（最强、较慢）",gm_lite:"Gemini 3.5 Flash-Lite（最便宜、最快）",shTitle:"共享题库",shPass:"班级密码",shName:"你的名字（显示在你共享的题组上）",shNote:"这是班级共享题库的密码，由服务器验证，只保存在这个浏览器里。",shAdmin:"管理员密码（仅网站所有者）",shForget:"删除密码",shChecking:"正在验证…",shOk:"共享题库已解锁。",shBad:"密码不对。",shDown:"无法连接共享题库。",shForbid:"只有共享这个题组的人或网站所有者才能删除。",shGone:"这个题组已经不在共享题库里了。",shLocked:"在“共享题库”里输入班级密码后，同学共享的题组会显示在这里。",shLoading:"正在加载共享题组…",shNone:"这一课还没有人共享题组。",sharedSets:n=>`同学共享的（${n}）`,shOpen:"打开",shDelete:"从共享题库删除",shDelAsk:"要从共享题库删除这个题组吗？所有人都将看不到它。",share:"共享给同学",shSharing:"正在共享…",shDone:"已共享，同学现在可以打开了。",shAlready:"这个题组已经在共享题库里了。",shNeedName:"请先在“共享题库”里填写名字。",seed:b=>`填充共享题库（${b}）`,seedNote:n=>`仅限网站所有者：用你的 AI 密钥为${n}课各生成一组阅读和一组听力，用你的 Google 密钥录制听力音频，并以你的名字共享。最多生成${2*n}次，录制${n}段音频。已有共享题组的课会跳过，所以可以中途停止后再运行。`,seedStop:"停止",seedStopping:"当前题组完成后停止…",seedChecking:"正在查看共享题库",seedNeedKey:"请先在 AI 设置里填入 AI 密钥。",seedDone:(m,s,a)=>`完成：新增${m}组，已有${s}组。${a?`因为没有 Google 密钥，${a}组听力没有音频。`:""}`,seedStopped:m=>`新增${m}组后已停止。再运行一次会接着做。`,seedFailed:m=>`出错了，新增${m}组后停止。再运行一次会接着做。`,shAudio:"正在播放随题组共享的录音。",shAudioErr:"共享的录音加载失败，改用其他语音。",shUpAudio:(i,n)=>`正在上传音频 ${i}/${n}…`,shDoneAudio:"已连同音频一起共享。同学不需要任何密钥就能听。",shNoAudio:"已共享，但没有音频。在 AI 设置里填入 Google Text-to-Speech 密钥后，点“共享给同学”会把音频也上传。",shAudioFail:"音频没有上传完。再点一次“共享给同学”会接着上传。",aiSettings:"AI 设置",gkey:"Google Cloud Text-to-Speech API 密钥（可选）",gkeyNote:"让听力页使用自然的韩语语音。只保存在这个浏览器里，播放时只发送到 texttospeech.googleapis.com。超出每月免费额度后，Google 会向该密钥所在的项目收费。",voicesUsed:v=>`语音：${v}`,ttsErr:"Google 语音无法使用，改用浏览器语音播放。",loadingAudio:"正在加载音频…",key:"Anthropic API 密钥",keyNote:"只保存在这个浏览器里，生成时只发送到 api.anthropic.com。费用记在该密钥的账户上。",save:"保存",forget:"删除密钥",model:"模型",saved:"已保存",
 m_opus:"Claude Opus 5.5（韩语最好）",m_sonnet:"Claude Sonnet 5.5（更便宜）",m_haiku:"Claude Haiku 5.5（最便宜、最快）",
 noKey:"在 AI 设置里填入 API 密钥即可在这里生成。没有密钥的话，可以复制提示词粘贴到 Claude 或 Gemini 的聊天里。",
 generate:"生成新题",generating:"正在生成…最多需要一分钟左右。",copyPrompt:"复制给 AI 聊天的提示词",copied:"已复制。请粘贴到 Claude 或 Gemini 的新聊天中。",
 genre:"文章类型",length:"长度",len_s:"短",len_m:"中",len_l:"长",any:"随机",
 g_expo:"说明文",g_news:"新闻报道",g_column:"评论",g_essay:"随笔",g_interview:"采访",
 kind:"类型",l_dialogue:"对话",l_news:"新闻",l_lecture:"讲座",l_interview:"采访",
 task:"题目",w_essay:"作文（TOPIK 第54题）",w_chart:"图表说明（TOPIK 第53题）",w_fill:"句子填空（TOPIK 第51–52题）",
 checkAnswers:"核对答案",score:(r,n)=>`${n}题中答对${r}题`,showTr:"显示译文",hideTr:"隐藏译文",highlights:"标出本课单词",glossary:"文中的其他单词",grammarUsed:"文中用到的语法",
 play:"▶ 播放",stop:"■ 停止",speed:"语速",script:"显示原文",hideScript:"隐藏原文",plays:n=>`已播放${n}次`,
 noVoice:"这个浏览器没有韩语语音合成，所以这里无法播放。原文仍然可以看。",
 yourAnswer:"你的答案",chars:(a,b)=>`含空格${a}字 · 不含空格${b}字`,target:(a,b)=>`目标：${a}–${b}字`,minutes:m=>`约${m}分钟`,timer:"开始计时",timerStop:"停止计时",
 feedback:"获取批改",feedbackLoading:"正在阅读你的答案…",tips:"提示",
 fbScore:"估计分数",corrections:"修改",strengths:"写得好的地方",improve:"需要改进",corrected:"修改后的答案",modelAns:"范文",targetsUsed:"用到的本课单词和语法",
 cat:{particle:"助词",grammar:"语法",vocabulary:"用词",collocation:"搭配",spelling:"拼写",spacing:"空格",register:"书面语",structure:"结构",content:"内容"},
 errKey:"API 密钥被拒绝。请在 AI 设置里检查。",errRate:"请求太多。请稍等后再试。",errNet:"无法连接 AI 服务。请检查网络。",errRefusal:"AI 拒绝了这个请求。请重新生成。",errCut:"回答被截断了。请再试一次。",errOther:"出错了：",errCredit:"API 账户余额不足。",
 emptyHint:"点击“生成新题”，根据本课主题、单词和语法生成新的练习。",newSentences:"每次由 AI 生成新例句。",needKey:"需要 API 密钥（在阅读页的 AI 设置里）。",
 vocab:"本课单词",grammar:"本课语法"
},
tw:{
 modes:{guide:"學習指南",test:"單字測試",read:"閱讀",listen:"聽力",write:"寫作"},
 scope:"出題範圍",sc_ch:"本課",sc_upto:(a,b)=>`第${a}–${b}課`,sc_level:l=>`${l}級全部`,sc_missed:"常錯的單字",
 sets:"單字表",set_v:"會話詞彙",set_x:"延伸詞彙",
 qtype:"題型",q_mix:"混合",q_m2w:"詞義 → 單字",q_w2m:"單字 → 詞義",q_cloze:"填空（課本例句）",q_type:"寫出單字",q_ai:"填空（AI 新例句）",
 count:"題數",all:"全部",quit:"結束測試",start:"開始測試",next:"下一題",finish:"查看結果",check:"檢查",
 correct:"正確",wrong:"不太對",answerWas:"答案",typeHere:"輸入韓語單字",hint:"提示",iWasRight:"我答對了，算正確",
 result:(r,n)=>`${n}題中答對${r}題`,missed:"需要複習的單字",retryMissed:"重做錯題",again:"新測試",perfect:"全部答對。완벽!",
 noMissed:"還沒有錯題。請先做一次測試。",tooFew:"依目前的設定單字不夠。",
 stats:(s,a)=>`已測試${s}個單字 · 正確率${a}%`,resetStats:"重設紀錄",resetAsk:"要重設本裝置上的單字測試紀錄嗎？",
 m2wQ:"哪個單字是這個意思？",w2mQ:"這個單字是什麼意思？",clozeQ:"哪個單字適合填入空格？",typeQ:"寫出韓語單字",
 qt:{main_idea:"主旨",detail:"細節",inference:"推斷",fill_blank:"填空",meaning:"含義",attitude:"態度"},qp:{numref:"解析用編號指代選項",multi:"兩道題混在一起",blank:"文中沒有空格標記",options:"選項和答案對不上",type:"題型不對",quote:"引用的句子不在文中",empty:"內容缺失"},legacyNote:n=>`這個已儲存的題組中有${n}道題有舊版本的問題。`,replaceBad:"重新生成這些題",replacing:"正在生成新題…",droppedNote:n=>`有${n}道題兩次都沒通過檢查，已去掉。`,flagged:"問題：",savedSets:n=>`已儲存的題組（${n}）`,retry:"重做這個題組",del:"刪除題組",delAsk:"要刪除這個已儲存的題組嗎？",retryAsk:"要重做這個題目嗎？你的答案和批改會被清除。",notTried:"未做",draftSaved:"草稿",libNote:n=>`生成的題組都會儲存在這個瀏覽器裡（每課每個頁籤最多${n}個），可以免費重做。`,evicted:n=>`瀏覽器儲存空間已滿，已刪除${n}個最早儲存的題組。`,provider:"用於生成的 AI",p_anthropic:"Claude（Anthropic）",p_gemini:"Gemini（Google）",gemKey:"Gemini API 金鑰",gemNote:"只儲存在這個瀏覽器裡，生成時只發送到 generativelanguage.googleapis.com。費用和用量上限都按該金鑰所在的 Google 專案計算。",gm_flash:"Gemini 3.8 Flash（推薦）",gm_argon:"Gemini 4 Argon（最強、較慢）",gm_lite:"Gemini 3.5 Flash-Lite（最便宜、最快）",shTitle:"共用題庫",shPass:"班級密碼",shName:"你的名字（顯示在你分享的題組上）",shNote:"這是班級共用題庫的密碼，由伺服器驗證，只儲存在這個瀏覽器裡。",shAdmin:"管理員密碼（僅網站所有者）",shForget:"刪除密碼",shChecking:"正在驗證…",shOk:"共用題庫已解鎖。",shBad:"密碼不對。",shDown:"無法連線共用題庫。",shForbid:"只有分享這個題組的人或網站所有者才能刪除。",shGone:"這個題組已經不在共用題庫裡了。",shLocked:"在「共用題庫」裡輸入班級密碼後，同學分享的題組會顯示在這裡。",shLoading:"正在載入分享題組…",shNone:"這一課還沒有人分享題組。",sharedSets:n=>`同學分享的（${n}）`,shOpen:"開啟",shDelete:"從共用題庫刪除",shDelAsk:"要從共用題庫刪除這個題組嗎？所有人都將看不到它。",share:"分享給同學",shSharing:"正在分享…",shDone:"已分享，同學現在可以打開了。",shAlready:"這個題組已經在共用題庫裡了。",shNeedName:"請先在「共用題庫」裡填寫名字。",seed:b=>`填滿共用題庫（${b}）`,seedNote:n=>`僅限網站擁有者：用你的 AI 金鑰為${n}課各產生一組閱讀和一組聽力，用你的 Google 金鑰錄製聽力音檔，並以你的名字共享。最多產生${2*n}次，錄製${n}段音檔。已有共享題組的課會跳過，所以可以中途停止後再執行。`,seedStop:"停止",seedStopping:"目前題組完成後停止…",seedChecking:"正在查看共用題庫",seedNeedKey:"請先在 AI 設定裡填入 AI 金鑰。",seedDone:(m,s,a)=>`完成：新增${m}組，已有${s}組。${a?`因為沒有 Google 金鑰，${a}組聽力沒有音檔。`:""}`,seedStopped:m=>`新增${m}組後已停止。再執行一次會接著做。`,seedFailed:m=>`發生錯誤，新增${m}組後停止。再執行一次會接著做。`,shAudio:"正在播放隨題組分享的錄音。",shAudioErr:"分享的錄音載入失敗，改用其他語音。",shUpAudio:(i,n)=>`正在上傳音訊 ${i}/${n}…`,shDoneAudio:"已連同音訊一起分享。同學不需要任何金鑰就能聽。",shNoAudio:"已分享，但沒有音訊。在 AI 設定裡填入 Google Text-to-Speech 金鑰後，點「分享給同學」會把音訊也上傳。",shAudioFail:"音訊沒有上傳完。再點一次「分享給同學」會接著上傳。",aiSettings:"AI 設定",gkey:"Google Cloud Text-to-Speech API 金鑰（選填）",gkeyNote:"讓聽力頁使用自然的韓語語音。只儲存在這個瀏覽器裡，播放時只發送到 texttospeech.googleapis.com。超出每月免費額度後，Google 會向該金鑰所在的專案收費。",voicesUsed:v=>`語音：${v}`,ttsErr:"Google 語音無法使用，改用瀏覽器語音播放。",loadingAudio:"正在載入音訊…",key:"Anthropic API 金鑰",keyNote:"只儲存在這個瀏覽器裡，生成時只發送到 api.anthropic.com。費用記在該金鑰的帳戶上。",save:"儲存",forget:"刪除金鑰",model:"模型",saved:"已儲存",
 m_opus:"Claude Opus 5.5（韓語最好）",m_sonnet:"Claude Sonnet 5.5（更便宜）",m_haiku:"Claude Haiku 5.5（最便宜、最快）",
 noKey:"在 AI 設定裡填入 API 金鑰即可在這裡生成。沒有金鑰的話，可以複製提示詞貼上到 Claude 或 Gemini 的聊天裡。",
 generate:"生成新題",generating:"正在生成…最多需要一分鐘左右。",copyPrompt:"複製給 AI 聊天的提示詞",copied:"已複製。請貼上到 Claude 或 Gemini 的新聊天中。",
 genre:"文章類型",length:"長度",len_s:"短",len_m:"中",len_l:"長",any:"隨機",
 g_expo:"說明文",g_news:"新聞報導",g_column:"評論",g_essay:"隨筆",g_interview:"採訪",
 kind:"類型",l_dialogue:"對話",l_news:"新聞",l_lecture:"講座",l_interview:"採訪",
 task:"題目",w_essay:"作文（TOPIK 第54題）",w_chart:"圖表說明（TOPIK 第53題）",w_fill:"句子填空（TOPIK 第51–52題）",
 checkAnswers:"核對答案",score:(r,n)=>`${n}題中答對${r}題`,showTr:"顯示譯文",hideTr:"隱藏譯文",highlights:"標出本課單字",glossary:"文中的其他單字",grammarUsed:"文中用到的文法",
 play:"▶ 播放",stop:"■ 停止",speed:"語速",script:"顯示原文",hideScript:"隱藏原文",plays:n=>`已播放${n}次`,
 noVoice:"這個瀏覽器沒有韓語語音合成，所以這裡無法播放。原文仍然可以看。",
 yourAnswer:"你的答案",chars:(a,b)=>`含空格${a}字 · 不含空格${b}字`,target:(a,b)=>`目標：${a}–${b}字`,minutes:m=>`約${m}分鐘`,timer:"開始計時",timerStop:"停止計時",
 feedback:"取得批改",feedbackLoading:"正在閱讀你的答案…",tips:"提示",
 fbScore:"估計分數",corrections:"修改",strengths:"寫得好的地方",improve:"需要改進",corrected:"修改後的答案",modelAns:"範文",targetsUsed:"用到的本課單字和文法",
 cat:{particle:"助詞",grammar:"文法",vocabulary:"用詞",collocation:"搭配",spelling:"拼字",spacing:"空格",register:"書面語",structure:"結構",content:"內容"},
 errKey:"API 金鑰被拒絕。請在 AI 設定裡檢查。",errRate:"請求太多。請稍等後再試。",errNet:"無法連線 AI 服務。請檢查網路。",errRefusal:"AI 拒絕了這個請求。請重新生成。",errCut:"回答被截斷了。請再試一次。",errOther:"出錯了：",errCredit:"API 帳戶餘額不足。",
 emptyHint:"點選「生成新題」，根據本課主題、單字和文法生成新的練習。",newSentences:"每次由 AI 生成新例句。",needKey:"需要 API 金鑰（在閱讀頁的 AI 設定裡）。",
 vocab:"本課單字",grammar:"本課文法"
},
tr:{
 modes:{guide:"Çalışma rehberi",test:"Kelime testi",read:"Okuma",listen:"Dinleme",write:"Yazma"},
 scope:"Kelimeler",sc_ch:"Bu bölüm",sc_upto:(a,b)=>`${a}–${b}. bölümler`,sc_level:l=>`Tüm ${l}급`,sc_missed:"Sık yanlış yaptığım kelimeler",
 sets:"Kelime listeleri",set_v:"Diyalog kelimeleri",set_x:"Ek kelimeler",
 qtype:"Soru tipi",q_mix:"Karışık",q_m2w:"Anlam → kelime",q_w2m:"Kelime → anlam",q_cloze:"Boşluk doldurma (ders kitabı cümleleri)",q_type:"Kelimeyi yaz",q_ai:"Boşluk doldurma (yapay zekânın yeni cümleleri)",
 count:"Soru sayısı",all:"Hepsi",quit:"Testi bitir",start:"Teste başla",next:"Sonraki",finish:"Sonuçları gör",check:"Kontrol et",
 correct:"Doğru",wrong:"Tam değil",answerWas:"Cevap",typeHere:"Korece kelimeyi yaz",hint:"İpucu",iWasRight:"Doğruydu, say",
 result:(r,n)=>`${n} soruda ${r} doğru`,missed:"Tekrar edilecek kelimeler",retryMissed:"Yanlışları tekrar çöz",again:"Yeni test",perfect:"Hiç yanlış yok. 완벽!",
 noMissed:"Henüz yanlış kelime yok. Önce bir test çöz.",tooFew:"Bu ayarlarla yeterli kelime yok.",
 stats:(s,a)=>`Şimdiye kadar ${s} kelime · %${a} doğru`,resetStats:"Geçmişimi sıfırla",resetAsk:"Bu cihazdaki kelime testi geçmişin sıfırlansın mı?",
 m2wQ:"Bu anlama gelen kelime hangisi?",w2mQ:"Bu kelime ne demek?",clozeQ:"Boşluğa hangi kelime gelir?",typeQ:"Korece kelimeyi yaz",
 qt:{main_idea:"Ana fikir",detail:"Ayrıntı",inference:"Çıkarım",fill_blank:"Boşluk doldurma",meaning:"Anlam",attitude:"Tutum"},qp:{numref:"açıklama şıklara numarayla atıf yapıyor",multi:"iki soru tek soruda birleşmiş",blank:"boşluk metinde işaretli değil",options:"şıklar ile cevap uyuşmuyor",type:"yanlış soru türü",quote:"alıntılanan ifade metinde yok",empty:"bir kısım eksik"},legacyNote:n=>`Kayıtlı bu setteki ${n} soruda eski sürümden kalan bir sorun var.`,replaceBad:"Bu soruları yeniden üret",replacing:"Yeni sorular yazılıyor…",droppedNote:n=>`${n} soru kontrolleri iki kez geçemediği için çıkarıldı.`,flagged:"Sorun:",savedSets:n=>`Kayıtlı setler (${n})`,retry:"Bu seti tekrar çöz",del:"Seti sil",delAsk:"Bu kayıtlı set silinsin mi?",retryAsk:"Bu görevi baştan yapmak ister misin? Cevabın ve geri bildirim silinecek.",notTried:"denenmedi",draftSaved:"taslak",libNote:n=>`Ürettiğin her set bu tarayıcıda saklanır (bölüm ve sekme başına en fazla ${n}), böylece ücretsiz tekrar çözebilirsin.`,evicted:n=>`Tarayıcı depolaması dolduğu için en eski ${n} kayıtlı set silindi.`,provider:"Üretim için yapay zekâ",p_anthropic:"Claude (Anthropic)",p_gemini:"Gemini (Google)",gemKey:"Gemini API anahtarı",gemNote:"Yalnızca bu tarayıcıda saklanır ve bir şey ürettiğinde yalnızca generativelanguage.googleapis.com adresine gönderilir. Ücret ve kullanım sınırları o anahtarın Google projesine göre işler.",gm_flash:"Gemini 3.8 Flash (önerilen)",gm_argon:"Gemini 4 Argon (en güçlü, daha yavaş)",gm_lite:"Gemini 3.5 Flash-Lite (en ucuz, en hızlı)",shTitle:"Ortak kütüphane",shPass:"Sınıf şifresi",shName:"Adın (paylaştığın setlerde görünür)",shNote:"Sınıfının ortak kütüphane için kullandığı şifre. Sunucu kontrol eder ve yalnızca bu tarayıcıda saklanır.",shAdmin:"Yönetici şifresi (yalnızca site sahibi)",shForget:"Şifreleri sil",shChecking:"Kontrol ediliyor…",shOk:"Ortak kütüphane açıldı.",shBad:"Bu şifre çalışmadı.",shDown:"Ortak kütüphaneye ulaşılamadı.",shForbid:"Bu seti yalnızca paylaşan kişi ya da site sahibi silebilir.",shGone:"Bu set artık ortak kütüphanede yok.",shLocked:"Ortak kütüphane bölümüne sınıf şifresini girince sınıf arkadaşlarının paylaştığı setler burada görünür.",shLoading:"Paylaşılan setler yükleniyor…",shNone:"Bu bölüm için henüz kimse set paylaşmadı.",sharedSets:n=>`Sınıf arkadaşlarının paylaştıkları (${n})`,shOpen:"Aç",shDelete:"Ortak kütüphaneden sil",shDelAsk:"Bu set herkes için ortak kütüphaneden silinsin mi?",share:"Sınıfla paylaş",shSharing:"Paylaşılıyor…",shDone:"Paylaşıldı. Sınıf arkadaşların artık açabilir.",shAlready:"Bu set zaten ortak kütüphanede.",shNeedName:"Önce Ortak kütüphane bölümüne adını ekle.",seed:b=>`Ortak kütüphaneyi doldur (${b})`,seedNote:n=>`Yalnızca site sahibi: ${n} bölümün her biri için senin yapay zekâ anahtarınla bir okuma ve bir dinleme seti üretir, dinleme sesini Google anahtarınla kaydeder ve senin adınla paylaşır. En fazla ${2*n} üretim ve ${n} metnin sesi. Zaten paylaşılmış seti olan bölümler atlanır; durdurup yeniden çalıştırabilirsin.`,seedStop:"Durdur",seedStopping:"Bu set bitince duracak…",seedChecking:"ortak kütüphane kontrol ediliyor",seedNeedKey:"Önce AI ayarlarına bir yapay zekâ anahtarı ekle.",seedDone:(m,s,a)=>`Bitti: ${m} yeni, ${s} zaten vardı.${a?` Google anahtarı olmadığı için ${a} dinleme setinde ses yok.`:""}`,seedStopped:m=>`${m} yeni setten sonra durduruldu. Devam etmek için yeniden çalıştır.`,seedFailed:m=>`Bir hata yüzünden ${m} yeni setten sonra durdu. Devam etmek için yeniden çalıştır.`,shAudio:"Bu setle paylaşılan kayıt çalınıyor.",shAudioErr:"Paylaşılan kayıt yüklenemedi, bu yüzden başka bir ses kullanılıyor.",shUpAudio:(i,n)=>`Ses yükleniyor ${i}/${n}…`,shDoneAudio:"Sesle birlikte paylaşıldı. Sınıf arkadaşların anahtarsız dinleyebilir.",shNoAudio:"Sessiz paylaşıldı. AI ayarlarına bir Google Text-to-Speech anahtarı eklersen Sınıfla paylaş sesi de yükler.",shAudioFail:"Ses yüklemesi tamamlanmadı. Devam etmek için Sınıfla paylaş'a yeniden bas.",aiSettings:"AI ayarları",gkey:"Google Cloud Text-to-Speech API anahtarı (isteğe bağlı)",gkeyNote:"Dinleme sekmesine doğal Korece sesler ekler. Yalnızca bu tarayıcıda saklanır ve ses çalınca yalnızca texttospeech.googleapis.com adresine gönderilir. Aylık ücretsiz miktar aşılınca Google o anahtarın projesine ücret yansıtır.",voicesUsed:v=>`Sesler: ${v}`,ttsErr:"Google sesi çalışmadı, bu yüzden tarayıcı sesi kullanılıyor.",loadingAudio:"Ses yükleniyor…",key:"Anthropic API anahtarı",keyNote:"Yalnızca bu tarayıcıda saklanır ve bir şey ürettiğinde yalnızca api.anthropic.com adresine gönderilir. Ücret o anahtarın hesabına yansır.",save:"Kaydet",forget:"Anahtarları sil",model:"Model",saved:"Kaydedildi",
 m_opus:"Claude Opus 5.5 (en iyi Korece)",m_sonnet:"Claude Sonnet 5.5 (daha ucuz)",m_haiku:"Claude Haiku 5.5 (en ucuz, en hızlı)",
 noKey:"Burada üretmek için AI ayarlarına bir API anahtarı ekle. Anahtar yoksa istemi kopyalayıp Claude ya da Gemini ile bir sohbete yapıştırabilirsin.",
 generate:"Yeni set üret",generating:"Yeni set hazırlanıyor… bir dakikaya kadar sürebilir.",copyPrompt:"Yapay zekâ sohbeti için istemi kopyala",copied:"Kopyalandı. Claude ya da Gemini ile yeni bir sohbete yapıştır.",
 genre:"Metin türü",length:"Uzunluk",len_s:"Kısa",len_m:"Orta",len_l:"Uzun",any:"Rastgele",
 g_expo:"Bilgilendirici metin",g_news:"Haber",g_column:"Köşe yazısı",g_essay:"Deneme",g_interview:"Röportaj",
 kind:"Tür",l_dialogue:"Konuşma",l_news:"Haber bülteni",l_lecture:"Ders",l_interview:"Röportaj",
 task:"Görev",w_essay:"Kompozisyon (TOPIK 54. soru)",w_chart:"Veri açıklama (TOPIK 53. soru)",w_fill:"Cümle tamamlama (TOPIK 51–52. sorular)",
 checkAnswers:"Cevapları kontrol et",score:(r,n)=>`${n} soruda ${r} doğru`,showTr:"Çeviriyi göster",hideTr:"Çeviriyi gizle",highlights:"Bölüm kelimelerini işaretle",glossary:"Metindeki diğer kelimeler",grammarUsed:"Metinde kullanılan dilbilgisi",
 play:"▶ Oynat",stop:"■ Durdur",speed:"Hız",script:"Metni göster",hideScript:"Metni gizle",plays:n=>`${n} kez dinlendi`,
 noVoice:"Bu tarayıcıda Korece seslendirme sesi yok, bu yüzden ses burada çalmıyor. Metni yine de okuyabilirsin.",
 yourAnswer:"Cevabın",chars:(a,b)=>`boşluklu ${a}자 · boşluksuz ${b}자`,target:(a,b)=>`Hedef: ${a}–${b}자`,minutes:m=>`yaklaşık ${m} dk`,timer:"Zamanlayıcıyı başlat",timerStop:"Zamanlayıcıyı durdur",
 feedback:"Geri bildirim al",feedbackLoading:"Cevabın okunuyor…",tips:"İpuçları",
 fbScore:"Tahmini puan",corrections:"Düzeltmeler",strengths:"İyi olanlar",improve:"Geliştirilecekler",corrected:"Düzeltilmiş cevabın",modelAns:"Örnek cevap",targetsUsed:"Kullandığın bölüm kelimeleri ve dilbilgisi",
 cat:{particle:"Ek (조사)",grammar:"Dilbilgisi",vocabulary:"Kelime seçimi",collocation:"Eşdizim",spelling:"Yazım",spacing:"Boşluk",register:"Yazı dili",structure:"Yapı",content:"İçerik"},
 errKey:"API anahtarı reddedildi. AI ayarlarından kontrol et.",errRate:"Şu an çok fazla istek var. Biraz bekleyip tekrar dene.",errNet:"Yapay zekâ hizmetine ulaşılamadı. Bağlantını kontrol et.",errRefusal:"Yapay zekâ bu isteği reddetti. Tekrar üretmeyi dene.",errCut:"Cevap yarıda kesildi. Tekrar dene.",errOther:"Bir sorun oluştu:",errCredit:"API hesabında kredi kalmamış.",
 emptyHint:"Bu bölümün konusu, kelimeleri ve dilbilgisiyle yeni bir set için Üret'e bas.",newSentences:"Her seferinde yapay zekâ yeni cümleler yazar.",needKey:"Bunun için API anahtarı gerekir (Okuma sekmesindeki AI ayarları).",
 vocab:"Bölüm kelimeleri",grammar:"Bölüm dilbilgisi"
}
};
const LANGNAME={en:"English",ja:"Japanese",zh:"Simplified Chinese",tw:"Traditional Chinese as used in Taiwan (Taiwanese vocabulary and phrasing)",tr:"Turkish"};
const MODELS=[["claude-opus-5-5","m_opus"],["claude-sonnet-5-5","m_sonnet"],["claude-haiku-5-5","m_haiku"]];
// Gemini model ids from Google's model list (Dec 2026): 3.8 Flash is what Google suggests for new projects
// Shared library: after deploying worker/ (see worker/README.md), put the Worker's address here,
// e.g. "https://yonsei-kli-shared.<your-subdomain>.workers.dev". Empty means the feature is hidden.
const SHARE_API="https://yonsei-kli-shared.daehanmigukin.workers.dev";
const GMODELS=[["gemini-3.8-flash","gm_flash"],["gemini-4-argon","gm_argon"],["gemini-3.5-flash-lite","gm_lite"]];

// ---------- helpers ----------
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}},
 json:(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},put:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,"");
// guide data is trusted HTML; AI output is escaped first, then **x** becomes <mark>
const hlAI=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<mark>$1</mark>");
const paras=s=>String(s||"").split(/\n\s*\n|\n/).filter(x=>x.trim()).map(p=>`<p>${hlAI(p)}</p>`).join("");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const norm=s=>String(s).replace(/<[^>]+>/g,"").replace(/[\s.,!?·~'"“”‘’\-]/g,"").toLowerCase();
const isPred=w=>/다$/.test(w.replace(/\(.*?\)/g,"").trim());

let T=P.en,L="en",CTX=null,MODE="test",main=null;
const st={}; // per-render state

// ---------- word pool ----------
function wordsOf(ctx,lv,from,to,sets){
  const out=[];
  (ctx.data[lv]||[]).forEach(c=>{if(c.n<from||c.n>to)return;c.units.forEach(u=>{
    sets.forEach(k=>(u[k]||[]).forEach(r=>{
      const m=r[3].match(/\*\*(.+?)\*\*/);
      out.push({id:`${lv}-${c.n}-${r[0]}`,lv,n:c.n,u:u.n,ut:u.t,set:k,w:r[0],mean:r[1],note:r[2],ex:r[3],exT:r[4],surf:m?m[1]:null,pred:isPred(r[0])});
    }));
  })});
  // drop duplicates (same word twice in a chapter)
  const seen=new Set();return out.filter(x=>seen.has(x.id)?false:(seen.add(x.id),true));
}
const stats=()=>store.json("kli.vstats",{});
function record(item,ok){
  const s=stats(),r=s[item.id]||{s:0,c:0};
  r.s++;if(ok)r.c++;r.l=ok?1:0;r.t=Date.now();s[item.id]=r;store.put("kli.vstats",s);
}
function weight(item,s){
  const r=s[item.id];if(!r)return 3;
  return 1+3*(1-r.c/r.s)+(r.l===0?2:0);
}
function weightedSample(items,k){
  const s=stats(),pool=items.map(x=>({x,w:weight(x,s)})),out=[];
  while(out.length<k&&pool.length){
    let tot=pool.reduce((a,b)=>a+b.w,0),r=Math.random()*tot,i=0;
    for(;i<pool.length-1;i++){r-=pool[i].w;if(r<=0)break}
    out.push(pool.splice(i,1)[0].x);
  }
  return out;
}
function isMissed(r){return r&&(r.l===0||(r.s>=2&&r.c/r.s<0.7))}

// ---------- Claude ----------
let sdk=null;
async function claude({system,user,schema,effort}){
  const key=store.get("kli.apiKey");
  if(!key)throw {kind:"key"};
  if(!sdk)sdk=await PRACTICE.loadSdk();
  const {Anthropic,betaJSONSchemaOutputFormat}=sdk;
  const client=new Anthropic({apiKey:key,dangerouslyAllowBrowser:true});
  const model=store.get("kli.model")||MODELS[0][0];
  let msg;
  try{
    msg=await client.beta.messages.parse({
      model,max_tokens:16000,
      // if the model declines for policy reasons, the API retries on its default fallback model
      betas:["server-side-fallback-2026-07-01"],fallbacks:"default",
      system,messages:[{role:"user",content:user}],
      output_config:{effort:effort||"medium",format:betaJSONSchemaOutputFormat(schema)}
    });
  }catch(e){
    if(e instanceof Anthropic.AuthenticationError||e instanceof Anthropic.PermissionDeniedError)throw {kind:"key"};
    if(e instanceof Anthropic.RateLimitError)throw {kind:"rate"};
    if(e instanceof Anthropic.APIConnectionError)throw {kind:"net"};
    if(e instanceof Anthropic.BadRequestError&&/credit/i.test(e.message||""))throw {kind:"credit"};
    throw {kind:"other",msg:e&&e.message||String(e)};
  }
  if(msg.stop_reason==="refusal")throw {kind:"refusal"};
  if(msg.stop_reason==="max_tokens")throw {kind:"cut"};
  if(!msg.parsed_output)throw {kind:"other",msg:"empty response"};
  return msg.parsed_output;
}
// ---------- Gemini ----------
let gsdk=null;
async function gemini({system,user,schema}){
  const key=store.get("kli.geminiKey");
  if(!key)throw {kind:"key"};
  if(!gsdk)gsdk=await PRACTICE.loadGeminiSdk();
  const {GoogleGenAI,ApiError}=gsdk;
  const ai=new GoogleGenAI({apiKey:key});
  let res;
  try{
    res=await ai.models.generateContent({model:store.get("kli.geminiModel")||GMODELS[0][0],contents:user,
      config:{systemInstruction:system,responseMimeType:"application/json",responseJsonSchema:schema,maxOutputTokens:16000}});
  }catch(e){
    if(e instanceof ApiError){
      if(e.status===401||e.status===403||(e.status===400&&/api key/i.test(e.message||"")))throw {kind:"key"};
      if(e.status===429)throw {kind:/billing|quota/i.test(e.message||"")&&!/rate/i.test(e.message||"")?"credit":"rate"};
      throw {kind:"other",msg:e.message};
    }
    throw {kind:"net"};
  }
  const c=res&&res.candidates&&res.candidates[0],why=c&&c.finishReason;
  if((res&&res.promptFeedback&&res.promptFeedback.blockReason)||/SAFETY|PROHIBITED|BLOCKLIST|SPII|RECITATION/.test(why||""))throw {kind:"refusal"};
  if(why==="MAX_TOKENS")throw {kind:"cut"};
  try{return JSON.parse(res.text)}catch(e){throw {kind:"other",msg:"the reply wasn't valid JSON"}}
}
// every generation goes through here; the provider is picked in AI settings
const provider=()=>store.get("kli.provider")==="gemini"?"gemini":"anthropic";
const hasAIKey=()=>!!store.get(provider()==="gemini"?"kli.geminiKey":"kli.apiKey");
function llm(args){return provider()==="gemini"?gemini(args):claude(args)}
function errText(e){
  const k=e&&e.kind;
  return k==="key"?T.errKey:k==="rate"?T.errRate:k==="net"?T.errNet:k==="refusal"?T.errRefusal:k==="cut"?T.errCut:k==="credit"?T.errCredit:T.errOther+" "+esc(e&&e.msg||e);
}

// ---------- chapter context for prompts ----------
function chapterInfo(ctx){
  const c=ctx.chapter,b=ctx.book;
  const units=c.units.map(u=>({
    title:u.t,
    grammar:u.g.map(g=>`${strip(g.f)} (${strip(g.en)})`),
    vocab:[...u.v,...u.x].map(r=>`${r[0]} = ${strip(r[1])}`)
  }));
  // grammar from this level's earlier chapters, so passages can build on what the class already learned
  const earlier=((ctx.data&&ctx.data[ctx.lv])||[]).filter(x=>x.n<c.n).flatMap(x=>x.units.flatMap(u=>u.g.map(g=>strip(g.f).replace(/[¹²³⁴⁵⁶⁷⁸⁹]/g,""))));
  return {lv:ctx.lv,book:b.id,n:c.n,title:c.t,en:strip(c.en),units,earlier};
}
// How hard a passage or script should be. The textbook lists alone made the model write 3~4급 prose
// with 5급 words dropped in, so the targets are spelled out: grammar, sentence shape, vocabulary, structure.
const ADV_GRAMMAR={
 5:"-는 반면(에), -(으)ㅁ에도 불구하고, -기 마련이다, -는 셈이다, -에 불과하다, -(으)ㄹ 뿐만 아니라, -는 데다가, -(으)ㄴ/는 탓에, -기는커녕, -(으)ㄹ수록, -는 한, -고자, -(으)므로, -(으)로 인해, -는 가운데, -다시피, -기 십상이다, -(으)ㄹ 수밖에 없다, -는 듯하다, -는가 하면, -(으)ㄹ지라도, -는 법이다, -(으)ㄴ 나머지, -는 바람에, -(으)ㄹ 리가 없다",
 4:"-는 반면(에), -(으)ㄹ 뿐만 아니라, -는 데다가, -(으)ㄹ수록, -(으)로 인해, -는 바람에, -(으)ㄹ 수밖에 없다, -는 듯하다, -(으)ㄴ/는 탓에, -다 보니, -더니, -(으)ㄴ 채로"
};
function levelText(I,mode){
  const lv=+I.lv===4?4:5,listen=mode==="listen";
  const pool=[...new Set(I.earlier||[])];
  const grammar=`Grammar: use every chapter grammar point above at least once, with the meaning the textbook teaches. Also use at least ${lv===5?6:4} other ${lv===5?"advanced":"upper-intermediate"} forms${pool.length?", favouring this level's earlier chapters ("+pool.join(", ")+")":""} and these: ${ADV_GRAMMAR[lv]}.${lv===5?" Intermediate connectives (-는데, -고, -어서, -면서) are fine but can't carry the text on their own.":""}`;
  if(lv===4)return `\nLevel target (4급, TOPIK II 3~4급):
- ${grammar}
- Sentences: mostly two linked clauses with some noun-modifying clauses; avoid long runs of short simple sentences.
- Vocabulary: work the chapter words in where they fit naturally, never one forced word per sentence.
- Structure: a clear point, but don't number the points (첫째/둘째/셋째).
- Then list the grammar you used in grammar_used: every chapter grammar point and each other form from the lists above, with the exact words from the text where it appears.`;
  return `\nLevel target (5급, TOPIK II 5급). A text that has 5급 words but 3~4급 sentences, grammar and structure is not 5급.
- ${grammar}
- Sentences: ${listen?"speech still sounds natural for the situation, but":"most sentences"} link two or three clauses and carry noun-modifying clauses (관형절) or nominalisations (-는 것, -(으)ㅁ, -기). Vary the length; short simple sentences are the exception.${listen?"":" In written texts aim for well over 40 characters per sentence on average."}
- Vocabulary: written, abstract Sino-Korean nouns and verbs that suit the topic (such as 인식, 통념, 요인, 측면, 양상, 실태, 여건, 비롯되다, 초래하다, 간과하다), used where a native ${listen?"speaker":"writer"} would. Work the chapter words in naturally; never push one target word into each sentence, and leave out words that don't fit. A proverb or four-character idiom at most once, only where it's natural.
- Structure: develop the ${listen?"talk":"argument"} through cause, concession and contrast instead of labelling it. Don't number points (첫째/둘째/셋째) or announce sections with questions like '해결 방안은 무엇일까?'. Leave something for the ${listen?"listener":"reader"} to infer: the ${listen?"speaker's":"writer's"} view, a reason or a consequence should follow from the text without being stated outright in one sentence.
- Register: a person's background shapes their viewpoint and examples, not the level of the language. A student narrator still ${listen?"speaks":"writes"} at 5급.${listen?" News, lectures and interviews use formal spoken style with dense sentences; a dialogue uses natural speech with indirect quotation (-다고 하던데, -냐고 하더라고요) and some abstract vocabulary, not one-line back-and-forth.":""}
- Then list the grammar you used in grammar_used: every chapter grammar point and each other advanced form, with the exact words from the text where it appears.`;
}
function infoText(I){
  return `Textbook: 새 연세한국어 어휘와 문법 ${I.book} (Yonsei Korean Language Institute, level ${I.lv}급)
Chapter ${I.n}: ${I.title} (${I.en})
`+I.units.map((u,i)=>`Unit ${I.n}-${i+1}: ${u.title}
  Grammar: ${u.grammar.join("; ")}
  Vocabulary: ${u.vocab.join(", ")}`).join("\n");
}
function sysPrompt(I){
  return `You write Korean study material for adult learners at Yonsei Korean Language Institute, level ${I.lv}급, who are also preparing for TOPIK II.
All Korean must be natural, accurate and at TOPIK ${I.lv}급 difficulty: real written or spoken Korean that a native speaker would produce, not textbook-stiff sentences.
Build every set on the chapter's theme. Use the chapter's grammar points with the meaning the textbook teaches (shown in parentheses), and work in as many of the chapter's vocabulary words as fit naturally, with their usual collocations.
Write every explanation, translation, tip and gloss in ${LANGNAME[L]}. Keep Korean examples in Korean.
Each request asks for a fresh set: pick a new angle, situation or sub-topic so repeated sets on the same chapter don't feel the same.`;
}
// ---- variety: the page picks an angle, a tone and the people in each set, favouring picks not used lately ----
const SPIN={
 angle:["개인적인 경험담","설문 조사나 통계 결과","찬성과 반대 의견의 대립","다른 나라와의 비교","과거와 현재의 변화","앞으로의 전망","문제점과 해결 방안","전문가의 분석","한 사람이나 한 장소의 사례","흔한 오해 바로잡기","세대 간의 차이","제도나 정책","예상하지 못한 부작용","평범한 일상의 한 장면","돈과 경제의 측면","윤리적인 딜레마","작은 실패에서 얻은 교훈","지역 공동체의 이야기"],
 tone:["진지하고 차분한","성찰적인","유머러스한","놀라운 반전이 있는","슬프고 아쉬운","희망적인","비판적인","따뜻한","회의적인","열정적인","담담한","긴장감 있는","향수를 불러일으키는","풍자적인","감동적인","현실적인 조언 위주의"],
 persona:["대학 신입생","취업 준비생","입사 2년 차 회사원","아이를 키우는 맞벌이 부모","은퇴한 초등학교 교사","동네에서 가게를 하는 자영업자","한국에 온 지 1년 된 유학생","고등학생","시골에서 농사를 짓는 70대","프리랜서 디자이너","대학 연구원","병원 간호사","스타트업 대표","경력 20년의 기자","10년 만에 다시 일을 시작한 사람","도시를 떠나 귀농한 30대","외국인 근로자 지원 센터 직원","구독자 만 명의 유튜버","동네 도서관 사서","택시 기사"],
 trait:["신중한","충동적인","낙천적인","걱정이 많은","전통을 중시하는","새로운 것을 좋아하는","실용적인","이상주의적인","내성적인","사교적인","고집이 센","귀가 얇은","꼼꼼한","덜렁대는","의심이 많은","감성적인","논리적인","경쟁심이 강한","느긋한","완벽주의적인","솔직한","겸손한","호기심이 많은","냉소적인"]
};
const spinKey=()=>`kli.spin.${MODE}.${CTX.lv}-${CTX.n}`;
// pick from a list, skipping what the last few sets used when possible
function fresh(list,used,n){
  const out=[];
  for(let k=0;k<n;k++){const ok=list.filter(x=>!used.includes(x)&&!out.includes(x));out.push(pick(ok.length?ok:list.filter(x=>!out.includes(x))))}
  return out;
}
function pickSpin(kind){
  const recent=store.json(spinKey(),[]).slice(0,6);
  const used=f=>recent.flatMap(r=>[].concat(r[f]||[]));
  const nPeople=MODE==="listen"&&(kind==="dialogue"||kind==="interview")?2:1;
  const personas=fresh(SPIN.persona,used("persona"),nPeople),traits=fresh(SPIN.trait,used("trait"),nPeople*2);
  return {unit:pick([0,1,2]),angle:fresh(SPIN.angle,used("angle"),1)[0],tone:fresh(SPIN.tone,used("tone"),1)[0],
    people:personas.map((p,i)=>({persona:p,traits:traits.slice(i*2,i*2+2)}))};
}
function rememberSpin(sp){
  const h=store.json(spinKey(),[]);
  h.unshift({angle:sp.angle,tone:sp.tone,persona:sp.people.map(p=>p.persona),trait:sp.people.flatMap(p=>p.traits)});
  store.put(spinKey(),h.slice(0,10));
}
function spinLines(sp,I){
  const focus=sp.unit?`${I.n}-${sp.unit} ${I.units[sp.unit-1].title}`:`${I.n}-1, ${I.n}-2`;
  return [`초점: ${focus}`,`각도: ${sp.angle}`,`분위기: ${sp.tone}`,...sp.people.map((p,i)=>`등장인물${sp.people.length>1?" "+(i+1):""}: ${p.persona}, ${p.traits.join("·")} 성격`)];
}
function spinText(sp,I){
  return `\nFor variety, build this set around these picks (in Korean):\n${spinLines(sp,I).map(l=>"- "+l).join("\n")}\nUse the focus unit's topic, take the angle, and keep the tone clear without overdoing it. Let each person's background and personality shape their opinion and what happened to them. For an expository text, article or lecture, make them the writer or speaker, or someone the text quotes or describes.`;
}
const histKey=()=>`kli.hist.${MODE}.${CTX.lv}-${CTX.n}`;
// history entries are {t:title, s:one-line summary}; older entries are plain title strings
const histLines=()=>store.json(histKey(),[]).map(e=>typeof e==="string"?e:e.s?`${e.t}: ${e.s}`:e.t);
function avoidLine(){
  const h=histLines();
  return h.length?`\nEarlier sets for this chapter covered these, so don't repeat their topic, situation or main point:\n${h.map(x=>"- "+x).join("\n")}`:"";
}
function remember(title,summary){
  const h=store.json(histKey(),[]);h.unshift(summary?{t:title,s:summary}:title);store.put(histKey(),h.slice(0,10));
}

// ---------- schemas ----------
const S=(props,req)=>({type:"object",properties:props,required:req||Object.keys(props),additionalProperties:false});
const str=d=>d?{type:"string",description:d}:{type:"string"};
const arr=(items,d)=>d?{type:"array",items,description:d}:{type:"array",items};
// Each question has exactly one type. The answer is given as the text of the correct choice (the page
// shuffles the choices and works out the number itself), and explanations quote choices instead of
// numbering them, so the numbers in an explanation can never disagree with the ①–④ on screen.
const QTYPES=["main_idea","detail","inference","fill_blank","meaning","attitude"];
const QITEM=()=>S({
  type:{type:"string",enum:QTYPES,description:"The one thing this question tests"},
  question:str("One TOPIK II-style question in Korean that asks exactly one thing"),
  options:arr(str(),"Exactly 4 answer choices in Korean, all different"),
  answer:str("The correct choice, copied exactly from options"),
  explanation:str("Why the correct choice is right and the others are wrong, in the learner's language. Refer to choices only by quoting their text; never by number, letter or position")
});
const Q=()=>arr(QITEM(),"The questions, one per planned type, in the planned order");
const GUSED=arr(S({form:str("The grammar form, e.g. -(으)ㅁ에도 불구하고"),quote:str("The exact words from the text where it is used, copied character for character")}),"Every chapter grammar point and every other advanced grammar form the text uses, each with the words where it appears");
const GLOSS=arr(S({word:str("Korean word"),meaning:str("Meaning in the learner's language")}),"Words in the text that are above this level or not in the chapter list, up to 8");
const SCHEMA={
 read:S({title:str("Korean title"),genre:str("Text type, in Korean"),
   passage:str("The Korean text. Separate paragraphs with a blank line. Wrap every chapter vocabulary word and chapter grammar form you use in **double asterisks**."),
   summary:str("One Korean sentence on this text's angle, situation and main point, so later sets can avoid repeating it"),
   translation:str("Full translation in the learner's language"),glossary:GLOSS,grammar_used:GUSED,questions:Q()}),
 listen:S({title:str("Korean title"),kind:str("Text type, in Korean"),
   speakers:arr(S({name:str("Speaker label as used in lines, e.g. 남자, 여자, 기자, 교수"),gender:{type:"string",enum:["male","female"]}})),
   lines:arr(S({speaker:str("Speaker label"),text:str("What they say, in Korean. Wrap chapter vocabulary and grammar forms in **double asterisks**.")}),"The script, one turn or sentence group per item"),
   summary:str("One Korean sentence on this script's angle, situation and main point, so later sets can avoid repeating it"),
   translation:str("Full translation in the learner's language"),glossary:GLOSS,grammar_used:GUSED,questions:Q()}),
 write:S({title:str("Short Korean title"),
   instructions:str("The TOPIK-style instruction line in Korean"),
   prompt:str("The task text in Korean. For the fill-in task, a short text with two blanks written exactly as (㉠) and (㉡)."),
   points:arr(str(),"For the essay: the 2–3 questions the essay must answer, in Korean. Otherwise empty."),
   data:S({title:str("Chart title in Korean; empty unless the task is describing data"),unit:str("Unit for the values, e.g. %, 명, 만 원"),
     groups:arr(S({label:str("Category or year in Korean"),value:{type:"number"}}),"Data points, 3–8; empty unless the task is describing data"),
     notes:arr(str(),"Extra facts given in Korean, such as causes or forecasts the writer should mention")}),
   min_chars:{type:"integer"},max_chars:{type:"integer"},minutes:{type:"integer"},
   tips:arr(str(),"2–4 short tips in the learner's language, including which chapter words or grammar would fit")}),
 feedback:S({score:{type:"integer"},max_score:{type:"integer"},level:str("Rough TOPIK level this answer shows, in Korean, e.g. 5급 수준"),
   summary:str("Two or three sentences of overall feedback in the learner's language"),
   corrections:arr(S({original:str("The learner's exact words"),corrected:str("The corrected Korean"),
     category:{type:"string",enum:["particle","grammar","vocabulary","collocation","spelling","spacing","register","structure","content"]},
     explanation:str("Short reason in the learner's language")}),"Every error, in order of appearance"),
   strengths:arr(str()),improvements:arr(str()),
   used:arr(str(),"Chapter vocabulary words and grammar forms the learner used correctly"),
   corrected_text:str("The learner's answer with minimal corrections, in Korean"),
   model_answer:str("A model answer in Korean at a high TOPIK level")}),
 cloze:S({items:arr(S({word:str("The target word exactly as given"),
   sentence:str("A new natural Korean sentence on the chapter theme where the target word's form is replaced by ＿＿＿"),
   answer:str("The exact form that fills the blank"),translation:str("Translation of the full sentence in the learner's language")}))})
};

// ---------- settings panel ----------
function settingsHTML(){
  const pv=provider(),key=store.get("kli.apiKey"),gem=store.get("kli.geminiKey"),gkey=store.get("kli.gttsKey");
  const model=store.get("kli.model")||MODELS[0][0],gmodel=store.get("kli.geminiModel")||GMODELS[0][0];
  const dots=v=>v?"••••••••••••":"";
  return `<details class="pset" ${hasAIKey()?"":"open"}><summary>${T.aiSettings} · ${pv==="gemini"?"Gemini":"Claude"}${hasAIKey()?" ✓":""}${gkey?" · Google TTS ✓":""}</summary>
  <div class="psetb">
   <label class="pf"><span>${T.provider}</span><select id="pprov"><option value="anthropic" ${pv==="anthropic"?"selected":""}>${T.p_anthropic}</option><option value="gemini" ${pv==="gemini"?"selected":""}>${T.p_gemini}</option></select></label>
   <div id="pp-anthropic" ${pv==="anthropic"?"":"hidden"}>
    <label class="pf"><span>${T.key}</span><input id="pkey" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" value="${dots(key)}"></label>
    <p class="pnote">${T.keyNote}</p>
    <label class="pf"><span>${T.model}</span><select id="pmodel">${MODELS.map(m=>`<option value="${m[0]}" ${m[0]===model?"selected":""}>${T[m[1]]}</option>`).join("")}</select></label>
   </div>
   <div id="pp-gemini" ${pv==="gemini"?"":"hidden"}>
    <label class="pf"><span>${T.gemKey}</span><input id="pgemkey" type="password" autocomplete="off" spellcheck="false" placeholder="AIza…" value="${dots(gem)}"></label>
    <p class="pnote">${T.gemNote}</p>
    <label class="pf"><span>${T.model}</span><select id="pgmodel">${GMODELS.map(m=>`<option value="${m[0]}" ${m[0]===gmodel?"selected":""}>${T[m[1]]}</option>`).join("")}</select></label>
   </div>
   <label class="pf"><span>${T.gkey}</span><input id="pgkey" type="password" autocomplete="off" spellcheck="false" placeholder="AIza…" value="${dots(gkey)}"></label>
   <p class="pnote">${T.gkeyNote}</p>
   <div class="prow"><button class="pbtn" id="psave">${T.save}</button>${key||gem||gkey?`<button class="pbtn ghost" id="pforget">${T.forget}</button>`:""}<span class="pmsg" id="psmsg"></span></div>
  </div></details>`;
}
function bindSettings(){
  const save=document.getElementById("psave");if(!save)return;
  save.onclick=()=>{
    const v=document.getElementById("pkey").value.trim();
    if(v&&!/^•+$/.test(v))store.set("kli.apiKey",v);
    const gm=document.getElementById("pgemkey").value.trim();
    if(gm&&!/^•+$/.test(gm))store.set("kli.geminiKey",gm);
    store.set("kli.provider",document.getElementById("pprov").value);
    store.set("kli.geminiModel",document.getElementById("pgmodel").value);
    const g=document.getElementById("pgkey").value.trim();
    if(g&&!/^•+$/.test(g)){store.set("kli.gttsKey",g);store.del("kli.gvoices")}
    store.set("kli.model",document.getElementById("pmodel").value);
    rerender();setTimeout(()=>{const m=document.getElementById("psmsg");if(m)m.textContent=T.saved},0);
  };
  const f=document.getElementById("pforget");if(f)f.onclick=()=>{store.del("kli.apiKey");store.del("kli.geminiKey");store.del("kli.gttsKey");store.del("kli.gvoices");rerender()};
  document.getElementById("pmodel").onchange=e=>store.set("kli.model",e.target.value);
  document.getElementById("pgmodel").onchange=e=>store.set("kli.geminiModel",e.target.value);
  document.getElementById("pprov").onchange=e=>{const g=e.target.value==="gemini";document.getElementById("pp-gemini").hidden=!g;document.getElementById("pp-anthropic").hidden=g};
}

// ---------- header ----------
function head(){
  const c=CTX.chapter;
  return `<div class="ch-head"><span class="num">${CTX.lv}급 · 제${c.n}과 · ${T.modes[MODE]}</span><h2 lang="ko">${c.t}</h2><p>${c.en}</p></div>`;
}
function opt(id,label,choices,val){
  return `<label class="pf"><span>${label}</span><select id="${id}">${choices.map(([v,t])=>`<option value="${v}" ${v===val?"selected":""}>${t}</option>`).join("")}</select></label>`;
}

// =====================================================================
// VOCAB TEST
// =====================================================================
function testSetup(msg){
  const b=CTX.book,cfg=store.json("kli.testcfg",{scope:"ch",sets:["v","x"],q:"mix",count:"10"});
  const s=stats(),ids=Object.keys(s),acc=ids.length?Math.round(100*ids.reduce((a,k)=>a+s[k].c,0)/ids.reduce((a,k)=>a+s[k].s,0)):0;
  const hasKey=hasAIKey();
  main.innerHTML=head()+`<div class="ppanel">
   ${opt("tscope",T.scope,[["ch",T.sc_ch],["upto",T.sc_upto(b.from,CTX.n)],["level",T.sc_level(CTX.lv)],["missed",T.sc_missed]],cfg.scope)}
   <fieldset class="pf"><legend>${T.sets}</legend>
     <label class="pck"><input type="checkbox" id="tsv" ${cfg.sets.includes("v")?"checked":""}> ${T.set_v}</label>
     <label class="pck"><input type="checkbox" id="tsx" ${cfg.sets.includes("x")?"checked":""}> ${T.set_x}</label></fieldset>
   ${opt("tq",T.qtype,[["mix",T.q_mix],["m2w",T.q_m2w],["w2m",T.q_w2m],["cloze",T.q_cloze],["type",T.q_type],["ai",T.q_ai]],cfg.q)}
   <p class="pnote" id="tqnote">${cfg.q==="ai"?(hasKey?T.newSentences:T.needKey):""}</p>
   ${opt("tcount",T.count,[["10","10"],["20","20"],["all",T.all]],cfg.count)}
   <div class="prow"><button class="pbtn primary" id="tstart">${T.start}</button><span class="pmsg" id="tmsg">${msg||""}</span></div>
   ${ids.length?`<p class="pnote">${T.stats(ids.length,acc)} · <button class="plink" id="treset">${T.resetStats}</button></p>`:""}
  </div>`;
  document.getElementById("tq").onchange=e=>{document.getElementById("tqnote").textContent=e.target.value==="ai"?(hasAIKey()?T.newSentences:T.needKey):""};
  const r=document.getElementById("treset");if(r)r.onclick=()=>{if(confirm(T.resetAsk)){store.del("kli.vstats");testSetup()}};
  document.getElementById("tstart").onclick=()=>{
    const c={scope:val("tscope"),sets:[document.getElementById("tsv").checked&&"v",document.getElementById("tsx").checked&&"x"].filter(Boolean),q:val("tq"),count:val("tcount")};
    if(!c.sets.length)c.sets=["v","x"];
    store.put("kli.testcfg",c);startTest(c);
  };
}
// the seeding run sets these instead of the page's dropdowns, since it builds sets for chapters not on screen
let VAL_OVERRIDE=null;
const val=id=>VAL_OVERRIDE&&id in VAL_OVERRIDE?VAL_OVERRIDE[id]:document.getElementById(id).value;

function scopeItems(c){
  const b=CTX.book;
  if(c.scope==="ch")return wordsOf(CTX,CTX.lv,CTX.n,CTX.n,c.sets);
  if(c.scope==="upto")return wordsOf(CTX,CTX.lv,b.from,CTX.n,c.sets);
  const all=wordsOf(CTX,CTX.lv,1,99,c.sets);
  if(c.scope==="level")return all;
  const s=stats();return all.filter(x=>isMissed(s[x.id]));
}
function distract(item,field,pool,n){
  const val=x=>field==="w"?x.w:field==="mean"?strip(x.mean):x.surf;
  const want=val(item),used=new Set([norm(want)]),out=[];
  const tiers=[pool.filter(x=>x.pred===item.pred),wordsOf(CTX,CTX.lv,1,99,["v","x"]).filter(x=>x.pred===item.pred),wordsOf(CTX,CTX.lv,1,99,["v","x"])];
  for(const t of tiers){for(const x of shuffle(t)){const v=val(x);if(!v||used.has(norm(v)))continue;used.add(norm(v));out.push(v);if(out.length>=n)return out}}
  return out;
}
function makeQ(item,type,pool){
  if(type==="mix"){const types=["m2w","w2m","type"];if(item.surf)types.push("cloze","cloze");type=pick(types)}
  if(type==="cloze"&&!item.surf)type="m2w";
  const q={item,type};
  if(type==="m2w"){q.answer=item.w;q.options=shuffle([item.w,...distract(item,"w",pool,3)])}
  else if(type==="w2m"){q.answer=strip(item.mean);q.options=shuffle([q.answer,...distract(item,"mean",pool,3)])}
  else if(type==="cloze"){q.answer=item.surf;q.options=shuffle([item.surf,...distract(item,"surf",pool,3)])}
  return q;
}
async function startTest(c){
  let items=scopeItems(c);
  if(c.scope==="missed"&&!items.length)return testSetup(T.noMissed);
  if(items.length<4&&c.q!=="type")return testSetup(T.tooFew);
  if(!items.length)return testSetup(T.tooFew);
  const k=c.count==="all"?items.length:Math.min(+c.count,items.length);
  const chosen=weightedSample(items,k);
  if(c.q==="ai"){
    if(!hasAIKey())return testSetup(T.needKey);
    const btn=document.getElementById("tstart");btn.disabled=true;document.getElementById("tmsg").textContent=T.generating;
    try{
      const I=chapterInfo(CTX);
      const out=await llm({system:sysPrompt(I),effort:"low",schema:SCHEMA.cloze,
        user:infoText(I)+`\n\nWrite one new fill-in-the-blank sentence for each of these target words. Each sentence must make the target word the only good fit, use it in a natural form with a typical collocation, and stay on this chapter's theme where possible. Keep "word" exactly as given.\nTarget words:\n`+chosen.map(x=>`${x.w} (${strip(x.mean)})`).join("\n")});
      const by=new Map(chosen.map(x=>[x.w,x]));
      const qs=[];
      (out.items||[]).forEach(it=>{const item=by.get(it.word);if(!item||!it.sentence.includes("＿")||!it.answer)return;
        qs.push({item,type:"aicloze",sentence:it.sentence,tr:it.translation,answer:it.answer});});
      qs.forEach(q=>{
        const others=qs.filter(o=>o!==q&&o.item.pred===q.item.pred).map(o=>o.answer);
        const extra=distract(q.item,"surf",items,3);
        const opts=[];const seen=new Set([norm(q.answer)]);
        for(const v of shuffle(others).concat(extra)){if(seen.has(norm(v)))continue;seen.add(norm(v));opts.push(v);if(opts.length>=3)break}
        q.options=shuffle([q.answer,...opts]);
      });
      if(!qs.length)throw {kind:"other",msg:"no usable sentences"};
      st.test={qs:shuffle(qs),i:0,right:0,miss:[],cfg:c};
    }catch(e){btn.disabled=false;document.getElementById("tmsg").innerHTML=errText(e);return}
  }else{
    st.test={qs:chosen.map(x=>makeQ(x,c.q,items)),i:0,right:0,miss:[],cfg:c};
  }
  showQ();
}
function wordCard(x){
  return `<div class="v"><div class="vtop"><span class="vw" lang="ko">${x.w}</span><span class="en">${x.mean}</span><span class="tag">${x.lv}급 ${x.n}-${x.u}</span></div>
  <p class="vnote">${x.note}</p><div class="vex"><div lang="ko">${x.ex.replace(/\*\*(.+?)\*\*/g,"<mark>$1</mark>")}</div><div class="ex-en en">${x.exT}</div></div></div>`;
}
function showQ(){
  const S=st.test,q=S.qs[S.i],it=q.item,n=S.qs.length;S.done=false;
  let prompt="",body="";
  if(q.type==="m2w")prompt=`<div class="pql">${T.m2wQ}</div><div class="pqm">${it.mean}</div>`;
  else if(q.type==="w2m")prompt=`<div class="pql">${T.w2mQ}</div><div class="pqw" lang="ko">${it.w}</div>`;
  else if(q.type==="cloze")prompt=`<div class="pql">${T.clozeQ}</div><div class="pqs" lang="ko">${it.ex.replace(/\*\*(.+?)\*\*/,'<span class="blank">＿＿＿</span>').replace(/\*\*(.+?)\*\*/g,"$1")}</div>`;
  else if(q.type==="aicloze")prompt=`<div class="pql">${T.clozeQ}</div><div class="pqs" lang="ko">${esc(q.sentence).replace(/＿+/,'<span class="blank">＿＿＿</span>')}</div>`;
  else if(q.type==="type")prompt=`<div class="pql">${T.typeQ}</div><div class="pqm">${it.mean}</div>`;
  if(q.type==="type")body=`<div class="ptype"><input id="tin" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${T.typeHere}"><button class="pbtn primary" id="tcheck">${T.check}</button><button class="pbtn ghost" id="thint">${T.hint}</button></div><div class="pmsg" id="thintv"></div>`;
  else body=`<div class="opts">${q.options.map((o,i)=>`<button class="opt" data-i="${i}" ${q.type==="w2m"?"":'lang="ko"'}><span class="k">${i+1}</span>${esc(o)}</button>`).join("")}</div>`;
  main.innerHTML=head()+`<div class="pcard">
   <div class="pprog"><span>${S.i+1} / ${n}</span><div class="pbar"><i style="width:${100*S.i/n}%"></i></div><span>✓ ${S.right}</span><button class="plink" id="tquit">${T.quit}</button></div>
   ${prompt}${body}<div class="pfb" id="tfb" hidden></div>
   <div class="prow end"><button class="pbtn primary" id="tnext" hidden>${S.i+1<n?T.next:T.finish}</button></div></div>`;
  main.querySelectorAll(".opt").forEach(b=>b.onclick=()=>answer(+b.dataset.i));
  const tin=document.getElementById("tin");
  if(tin){tin.focus();document.getElementById("tcheck").onclick=()=>answer(tin.value);
    tin.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();e.stopPropagation();if(!S.done)answer(tin.value)}};
    document.getElementById("thint").onclick=()=>{document.getElementById("thintv").textContent=`${[...it.w][0]}${"○".repeat(Math.max(0,[...it.w].length-1))}`}}
  document.getElementById("tnext").onclick=nextQ;
  document.getElementById("tquit").onclick=()=>{const k=S.i+(S.done?1:0);if(!k){st.test=null;testSetup();return}S.qs=S.qs.slice(0,k);results()};
}
function typedOk(item,v){
  const alts=item.w.split(/[\/,]/).flatMap(a=>[a,a.replace(/\(.*?\)/g,"")]).concat(item.w.replace(/\(.*?\)/g,""));
  return v.trim()&&alts.some(a=>norm(a)===norm(v));
}
function answer(x){
  const S=st.test,q=S.qs[S.i],it=q.item;if(S.done)return;S.done=true;
  let ok;
  if(q.type==="type"){ok=typedOk(it,x);document.getElementById("tin").disabled=true;document.getElementById("tcheck").disabled=true}
  else{ok=q.options[x]===q.answer;main.querySelectorAll(".opt").forEach((b,i)=>{b.disabled=true;if(q.options[i]===q.answer)b.classList.add("right");else if(i===x)b.classList.add("bad")})}
  finishAnswer(ok);
}
function finishAnswer(ok){
  const S=st.test,q=S.qs[S.i],it=q.item;
  record(it,ok);if(ok)S.right++;else S.miss.push(it);
  const fb=document.getElementById("tfb");fb.hidden=false;
  fb.innerHTML=`<div class="pverdict ${ok?"ok":"no"}">${ok?T.correct:T.wrong}${!ok?` · ${T.answerWas}: <b lang="ko">${esc(q.answer)}</b>`:""}</div>
   ${q.type==="aicloze"?`<div class="pnote" lang="ko">${esc(q.sentence.replace(/＿+/,q.answer))}</div><div class="pnote">${esc(q.tr)}</div>`:""}
   ${wordCard(it)}
   ${!ok&&q.type==="type"?`<button class="plink" id="tover">${T.iWasRight}</button>`:""}`;
  const ov=document.getElementById("tover");if(ov)ov.onclick=()=>{
    // undo the miss and count it right
    const s=stats(),r=s[it.id];if(r){r.c++;r.l=1;store.put("kli.vstats",s)}
    S.right++;S.miss.pop();fb.querySelector(".pverdict").className="pverdict ok";fb.querySelector(".pverdict").textContent=T.correct;ov.remove();
  };
  const nx=document.getElementById("tnext");nx.hidden=false;nx.focus({preventScroll:true});
}
function nextQ(){const S=st.test;S.i++;if(S.i<S.qs.length)showQ();else results()}
function results(){
  const S=st.test,n=S.qs.length;st.test=null;
  main.innerHTML=head()+`<div class="pcard"><div class="pscore">${T.result(S.right,n)}</div><div class="pbar big"><i style="width:${100*S.right/n}%"></i></div>
   ${S.miss.length?`<div class="sec-label">${T.missed}</div><div class="vlist">${S.miss.map(wordCard).join("")}</div>`:`<p>${T.perfect}</p>`}
   <div class="prow">${S.miss.length?`<button class="pbtn primary" id="tretry">${T.retryMissed}</button>`:""}<button class="pbtn" id="tagain">${T.again}</button></div></div>`;
  const r=document.getElementById("tretry");
  if(r)r.onclick=()=>{const miss=S.miss;const q=S.cfg.q==="ai"?"mix":S.cfg.q;st.test={qs:shuffle(miss).map(x=>makeQ(x,q,miss.length>=4?miss:scopeItems(S.cfg))),i:0,right:0,miss:[],cfg:S.cfg};showQ()};
  document.getElementById("tagain").onclick=()=>testSetup();
}
document.addEventListener("keydown",e=>{
  if(MODE!=="test"||!st.test||(e.target.matches&&e.target.matches("input,select,textarea,button"))||e.metaKey||e.ctrlKey||e.altKey)return;
  const S=st.test;
  if(!S.done&&/^[1-4]$/.test(e.key)){const b=main.querySelector(`.opt[data-i="${+e.key-1}"]`);if(b){e.preventDefault();b.click()}}
  else if(S.done&&e.key==="Enter"){e.preventDefault();nextQ()}
});

// =====================================================================
// GENERATED SETS: reading, listening, writing
// =====================================================================
const lastKey=()=>`kli.last.${MODE}.${CTX.lv}-${CTX.n}`;
// ---- saved sets: every generated set is kept per chapter and mode, so it can be reopened and redone for free ----
const LIB_MAX=30; // per chapter and mode; the oldest beyond this are dropped
const libKey=()=>`kli.lib.${MODE}.${CTX.lv}-${CTX.n}`,curKey=()=>`kli.cur.${MODE}.${CTX.lv}-${CTX.n}`;
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let evicted=0;
function quotaErr(e){return e&&(e.name==="QuotaExceededError"||e.name==="NS_ERROR_DOM_QUOTA_REACHED"||e.code===22||e.code===1014)}
// the oldest saved set in another chapter or tab
function oldestElsewhere(keepId){
  let best=null;
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!/^kli\.lib\./.test(k)||k===libKey())continue;
    (store.json(k,[])||[]).forEach(r=>{if(r.id!==keepId&&(!best||(r.at||0)<best.at))best={k,id:r.id,at:r.at||0}})}
  return best;
}
// writes this chapter's list; when browser storage is full, removes the oldest saved sets (here or
// elsewhere, never the one being saved) until it fits, and counts them so the page can say so
function writeLib(list,keepId){
  for(;;){
    try{localStorage.setItem(libKey(),JSON.stringify(list));return true}
    catch(e){
      if(!quotaErr(e))return false;
      let own=null;list.forEach(r=>{if(r.id!==keepId&&(!own||(r.at||0)<(own.at||0)))own=r});
      const other=oldestElsewhere(keepId);
      if(!own&&!other)return false;
      if(own&&(!other||(own.at||0)<=other.at))list=list.filter(r=>r!==own);
      else store.put(other.k,store.json(other.k,[]).filter(r=>r.id!==other.id));
      evicted++;
    }
  }
}
function loadLib(){
  let list=store.json(libKey(),[]);
  // the single "last set" kept by earlier versions moves into the library
  const last=store.json(lastKey(),null);
  if(last&&last.item){last.id=last.id||newId();last.at=last.at||Date.now();if(!list.some(r=>r.id===last.id))list.unshift(last);
    writeLib(list,last.id);store.set(curKey(),last.id);store.del(lastKey())}
  return list;
}
function addToLib(rec){
  rec.id=newId();rec.at=Date.now();
  const list=[rec,...loadLib()].slice(0,LIB_MAX);
  writeLib(list,rec.id);store.set(curKey(),rec.id);
}
function save(rec){
  const list=loadLib(),i=list.findIndex(r=>r.id===rec.id);
  if(i<0)list.unshift(rec);else list[i]=rec;
  writeLib(list,rec.id);
  const o=document.querySelector(`#glib option[value="${rec.id}"]`);if(o)o.textContent=setLabel(rec);
}
function deleteSet(id){
  writeLib(loadLib().filter(r=>r.id!==id));
  if(store.get(curKey())===id)store.del(curKey());
}
// a fresh attempt at a saved set: clear answers, and shuffle the choices again
function resetSet(rec){
  rec.sel={};rec.checked=false;rec.plays=0;rec.draft=undefined;rec.fb=null;
  const qs=rec.item&&rec.item.questions;
  if(qs)rec.item.questions=qs.map(q=>q.answerText!=null&&q.answer>=0?finalize(q):q);
  rec.tries=(rec.tries||1)+1;save(rec);
}
function setLabel(r){
  const d=new Date(r.at||0),date=`${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
  const it=r.item||{};
  let state;
  if(MODE==="write")state=r.fb?`${r.fb.score}/${r.fb.max_score}`:(r.draft&&(typeof r.draft==="string"?r.draft.trim():(r.draft.a||r.draft.b)))?T.draftSaved:T.notTried;
  else state=r.checked?T.score((it.questions||[]).filter((q,i)=>r.sel[i]===q.answer).length,(it.questions||[]).length):T.notTried;
  const title=MODE==="listen"&&!r.checked?`🎧 ${it.kind||""}`:(it.title||"");
  return `${date} · ${title} · ${state}${r.by?` · ${r.by}`:r.sharedId?" · ☁":""}`;
}
function libHTML(list,cur){
  if(!list.length)return "";
  return `<div class="ppanel plib"><label class="pf"><span>${T.savedSets(list.length)}</span><select id="glib">${list.map(r=>`<option value="${esc(r.id)}" ${r.id===cur?"selected":""}>${esc(setLabel(r))}</option>`).join("")}</select></label>
   <div class="prow"><button class="pbtn" id="gretry">${T.retry}</button>${shareOn()?`<button class="pbtn" id="gshare">${T.share}</button>`:""}<button class="pbtn ghost" id="gdel">${T.del}</button><span class="pmsg" id="glibmsg">${evicted?T.evicted(evicted):""}</span></div>
   <p class="pnote">${T.libNote(LIB_MAX)}</p></div>`;
}
// ---- shared library (optional): sets classmates share through the class's own Cloudflare Worker ----
// The class password is checked by the Worker (worker/), never here. Everything that comes back from it
// was written by someone else, so cleanShared() keeps only the fields this page uses, with the right types.
const shareOn=()=>!!SHARE_API&&!!store.get("kli.sharePass");
async function shareFetch(path,init={},pass){
  const h={Authorization:"Bearer "+(pass||store.get("kli.sharePass")||""),...(init.headers||{})};
  if(init.body)h["Content-Type"]="application/json";
  let r;try{r=await fetch(SHARE_API.replace(/\/+$/,"")+path,{...init,headers:h})}catch(e){throw {kind:"down"}}
  let j=null;try{j=await r.json()}catch(e){}
  if(r.status===401)throw {kind:"pass"};
  if(r.status===403)throw {kind:"forbid"};
  if(r.status===404)throw {kind:"gone"};
  if(!r.ok||!j)throw {kind:"down"};
  return j;
}
async function shareBin(path){
  let r;try{r=await fetch(SHARE_API.replace(/\/+$/,"")+path,{headers:{Authorization:"Bearer "+(store.get("kli.sharePass")||"")}})}catch(e){throw {kind:"down"}}
  if(!r.ok)throw {kind:r.status===401?"pass":"down"};
  return r.blob();
}
const shErr=e=>({pass:T.shBad,forbid:T.shForbid,gone:T.shGone}[e&&e.kind]||T.shDown);
function fit(s,v){
  if(s.type==="object"){const o={};for(const k in s.properties)o[k]=fit(s.properties[k],v&&typeof v==="object"?v[k]:undefined);return o}
  if(s.type==="array")return Array.isArray(v)?v.slice(0,60).map(x=>fit(s.items,x)):[];
  if(s.type==="number"||s.type==="integer"){let n=Number(v);if(!isFinite(n))n=0;return s.type==="integer"?Math.round(n):n}
  const t=(typeof v==="string"?v:v==null?"":String(v)).slice(0,20000);
  return s.enum&&!s.enum.includes(t)?"":t;
}
function cleanShared(mode,set){
  set=set&&typeof set==="object"?set:{};
  const raw=set.item&&typeof set.item==="object"?set.item:{},item=fit(SCHEMA[mode],raw);
  if(mode==="write")item.task=["essay","chart","fill"].includes(raw.task)?raw.task:"essay";
  else item.questions=(Array.isArray(raw.questions)?raw.questions:[]).slice(0,10).map(q=>{
    q=q&&typeof q==="object"?q:{};
    const options=fit(arr(str()),q.options).slice(0,4),a=Number(q.answer);
    const answerText=fit(str(),q.answerText!=null?q.answerText:Number.isInteger(a)?options[a]:q.answer);
    return {type:QTYPES.includes(q.type)?q.type:"",question:fit(str(),q.question),options,
      answer:options.findIndex(o=>norm(o)===norm(answerText)),answerText,explanation:fit(str(),q.explanation)};
  });
  const sp=set.spin&&typeof set.spin==="object"?set.spin:null;
  const spin=sp?{unit:Math.min(2,Math.max(0,Math.round(Number(sp.unit))||0)),angle:fit(str(),sp.angle),tone:fit(str(),sp.tone),
    people:(Array.isArray(sp.people)?sp.people:[]).slice(0,3).map(p=>({persona:fit(str(),p&&p.persona),traits:fit(arr(str()),p&&p.traits).slice(0,3)}))}:null;
  return {item,spin,dropped:Math.min(10,Math.max(0,Math.round(Number(set.dropped))||0))};
}
function shareSetHTML(){
  if(!SHARE_API)return "";
  const p=store.get("kli.sharePass"),a=store.get("kli.shareAdmin"),dots=v=>v?"••••••••":"";
  return `<details class="pset"><summary>${T.shTitle}${p?" ✓":""}</summary><div class="psetb">
   <label class="pf"><span>${T.shPass}</span><input id="shpass" type="password" autocomplete="off" spellcheck="false" value="${dots(p)}"></label>
   <label class="pf"><span>${T.shName}</span><input id="shname" maxlength="40" autocomplete="off" value="${esc(store.get("kli.shareName")||"")}"></label>
   <p class="pnote">${T.shNote}</p>
   <label class="pf"><span>${T.shAdmin}</span><input id="shadmin" type="password" autocomplete="off" spellcheck="false" value="${dots(a)}"></label>
   <div class="prow"><button class="pbtn" id="shsave">${T.save}</button>${p||a?`<button class="pbtn ghost" id="shforget">${T.shForget}</button>`:""}<span class="pmsg" id="shsmsg"></span></div>
   ${p?seedHTML():""}
  </div></details>`;
}
function bindShareSettings(){
  const b=document.getElementById("shsave");if(!b)return;
  const msg=document.getElementById("shsmsg"),done=m=>{rerender();setTimeout(()=>{const s=document.getElementById("shsmsg");if(s)s.textContent=m;const d=s&&s.closest("details");if(d)d.open=true},0)};
  b.onclick=async()=>{
    store.set("kli.shareName",document.getElementById("shname").value.trim().slice(0,40));
    const a=document.getElementById("shadmin").value;if(a&&!/^•+$/.test(a))store.set("kli.shareAdmin",a);
    const p=document.getElementById("shpass").value;
    if(!p||/^•+$/.test(p))return done(T.saved);
    b.disabled=true;msg.textContent=T.shChecking;
    try{await shareFetch("/api/check",{},p);store.set("kli.sharePass",p);done(T.shOk)}
    catch(e){msg.textContent=shErr(e);b.disabled=false}
  };
  const f=document.getElementById("shforget");if(f)f.onclick=()=>{store.del("kli.sharePass");store.del("kli.shareAdmin");rerender()};
  const sb=document.getElementById("seedbtn");if(sb)sb.onclick=seedLibrary;
}
function sharedHTML(){
  if(!SHARE_API)return "";
  return `<div class="ppanel"><div id="pshbody"><p class="pnote">${shareOn()?T.shLoading:T.shLocked}</p></div></div>`;
}
function shLabel(s,have){
  const d=new Date(s.at||0),date=`${d.getMonth()+1}/${d.getDate()}`;
  return `${date} · ${MODE==="listen"&&!have.has(s.id)?`🎧 ${s.kind||""}`:(s.title||"")} · ${s.by||""}${MODE==="listen"&&s.audio>0?" · 🔊":""}${have.has(s.id)?" · ✓":""}`;
}
async function loadShared(){
  const body=document.getElementById("pshbody");if(!body||!shareOn())return;
  let j;try{j=await shareFetch(`/api/sets?mode=${MODE}&lv=${CTX.lv}&ch=${CTX.n}`)}
  catch(e){if(body.isConnected)body.innerHTML=`<p class="perr">${esc(shErr(e))}</p>`;return}
  if(!body.isConnected)return;
  const sets=Array.isArray(j.sets)?j.sets:[];
  if(!sets.length){body.innerHTML=`<p class="pnote">${T.shNone}</p>`;return}
  const tokens=store.json("kli.shareTokens",{}),admin=store.get("kli.shareAdmin"),have=new Set(loadLib().map(r=>r.sharedId).filter(Boolean));
  body.innerHTML=`<label class="pf"><span>${T.sharedSets(sets.length)}</span><select id="shsel">${sets.map(s=>`<option value="${esc(s.id)}">${esc(shLabel(s,have))}</option>`).join("")}</select></label>
   <div class="prow"><button class="pbtn" id="shopen">${T.shOpen}</button><button class="pbtn ghost" id="shdel">${T.shDelete}</button><span class="pmsg" id="shmsg"></span></div>`;
  const sel=document.getElementById("shsel"),del=document.getElementById("shdel"),msg=document.getElementById("shmsg");
  const upd=()=>{del.style.display=admin||tokens[sel.value]?"":"none"};sel.onchange=upd;upd();
  document.getElementById("shopen").onclick=()=>openShared(sel.value,msg);
  del.onclick=async()=>{
    if(!confirm(T.shDelAsk))return;
    const h={};if(tokens[sel.value])h["X-KLI-Token"]=tokens[sel.value];if(admin)h["X-KLI-Admin"]=admin;
    try{await shareFetch(`/api/sets/${encodeURIComponent(sel.value)}`,{method:"DELETE",headers:h});delete tokens[sel.value];store.put("kli.shareTokens",tokens);loadShared()}
    catch(e){msg.textContent=shErr(e)}
  };
}
async function openShared(id,msg){
  const have=loadLib().find(r=>r.sharedId===id);
  if(have){store.set(curKey(),have.id);stopAudio();genSetup();return}
  msg.textContent=T.shLoading;
  let j;try{j=await shareFetch(`/api/sets/${encodeURIComponent(id)}`)}catch(e){msg.textContent=shErr(e);return}
  if(j.mode!==MODE||+j.lv!==+CTX.lv||+j.ch!==+CTX.n){msg.textContent=T.shDown;return}
  const rec={...cleanShared(MODE,j.set),sel:{},checked:false,sharedId:id,by:String(j.by||"").slice(0,40),audio:Math.min(60,Math.max(0,Math.round(Number(j.audio))||0))};
  remember(rec.item.title,rec.item.summary);
  addToLib(rec);stopAudio();genSetup();
}
// a listening set is still missing audio when the sharer can upload it and it isn't all there yet
const needsAudio=rec=>MODE==="listen"&&rec.sharedId&&store.json("kli.shareTokens",{})[rec.sharedId]&&!(rec.audio>=((rec.item&&rec.item.lines)||[]).length);
async function shareSet(rec,btn,msg){
  if(rec.sharedId&&!needsAudio(rec)){msg.textContent=T.shAlready;return}
  const by=store.get("kli.shareName");if(!by){msg.textContent=T.shNeedName;return}
  btn.disabled=true;msg.textContent=T.shSharing;
  try{
    if(!rec.sharedId){
      const j=await shareFetch("/api/sets",{method:"POST",body:JSON.stringify({mode:MODE,lv:CTX.lv,ch:CTX.n,by,set:cleanShared(MODE,rec)})});
      if(j.token){const t=store.json("kli.shareTokens",{});t[j.id]=j.token;store.put("kli.shareTokens",t)}
      rec.sharedId=j.id;save(rec);
      if(j.already&&!j.token){msg.textContent=T.shAlready;loadShared();btn.disabled=false;return}
    }
    if(MODE!=="listen")msg.textContent=T.shDone;
    else if(!store.get("kli.gttsKey"))msg.textContent=T.shNoAudio;
    else{await uploadAudio(rec,msg);msg.textContent=T.shDoneAudio}
    loadShared();
  }catch(e){msg.textContent=e&&e.kind?(rec.sharedId&&MODE==="listen"?T.shAudioFail:shErr(e)):T.shAudioFail;loadShared()}
  btn.disabled=false;
}
// records each line with the sharer's Google key at normal speed (reusing audio already made this session)
// and uploads it in order; picks up where an earlier try stopped
async function uploadAudio(rec,msg,persist){
  persist=persist||save;
  const id=rec.sharedId,token=store.json("kli.shareTokens",{})[id],it=rec.item,lines=it.lines||[];
  const j=await shareFetch(`/api/sets/${encodeURIComponent(id)}`);
  rec.audio=Math.max(0,Number(j.audio)||0);persist(rec);
  const key=store.get("kli.gttsKey"),v=await googleVoices(key);
  for(let i=rec.audio;i<lines.length;i++){
    msg.textContent=T.shUpAudio(i+1,lines.length);
    const src=await synth(key,lines[i].text.replace(/\*\*/g,""),gVoiceName(v,it,lines[i].speaker),1);
    const bytes=Uint8Array.from(atob(src.slice(src.indexOf(",")+1)),c=>c.charCodeAt(0));
    let r;try{r=await fetch(SHARE_API.replace(/\/+$/,"")+`/api/sets/${encodeURIComponent(id)}/audio/${i}`,{method:"PUT",
      headers:{Authorization:"Bearer "+store.get("kli.sharePass"),"Content-Type":"audio/mpeg","X-KLI-Token":token},body:bytes})}catch(e){throw {kind:"down"}}
    if(!r.ok)throw {kind:"down"};
    rec.audio=i+1;persist(rec);
  }
}
// ---- admin: fill the shared library with one reading and one listening set for every chapter of the book ----
// Runs in the site owner's browser with their own AI and Google keys. A chapter and tab that already has a
// shared set (for listening, one with audio) is skipped, so stopping and running it again picks up the rest.
let seeding=null,seedStatus="";
function seedMsg(t){seedStatus=t;const el=document.getElementById("seedmsg");if(el)el.textContent=t}
function seedHTML(){
  if(!store.get("kli.shareAdmin")||!CTX||!CTX.book)return "";
  return `<div class="prow"><button class="pbtn" id="seedbtn">${seeding?T.seedStop:T.seed(CTX.book.id)}</button><span class="pmsg" id="seedmsg">${esc(seedStatus)}</span></div>
   <p class="pnote">${T.seedNote(CTX.book.to-CTX.book.from+1)}</p>`;
}
async function seedLibrary(){
  if(seeding){seeding.stop=true;seedMsg(T.seedStopping);return}
  const by=store.get("kli.shareName");if(!by){seedMsg(T.shNeedName);return}
  if(!hasAIKey()){seedMsg(T.seedNeedKey);return}
  const base=CTX,book=CTX.book,gtts=!!store.get("kli.gttsKey");
  const chapters=((base.data&&base.data[book.lv])||[]).filter(c=>c.n>=book.from&&c.n<=book.to);
  const jobs=chapters.flatMap(c=>["read","listen"].map(mode=>({c,mode})));
  seeding={stop:false};const b=document.getElementById("seedbtn");if(b)b.textContent=T.seedStop;
  let made=0,skipped=0,noAudio=0;
  try{
    for(let k=0;k<jobs.length;k++){
      if(seeding.stop)throw {kind:"stopped"};
      const {c,mode}=jobs[k],ctx={...base,lv:book.lv,n:c.n,chapter:c},where=`${book.lv}급 ${c.n}과 ${T.modes[mode]}`;
      const persist=r=>withCtx(ctx,mode,()=>save(r)),say={set textContent(t){seedMsg(`${where}: ${t}`)}};
      // a listening set this run shared earlier whose audio didn't finish: finish it first
      const tokens=store.json("kli.shareTokens",{});
      const half=mode==="listen"&&gtts&&withCtx(ctx,mode,()=>loadLib()).find(r=>r.sharedId&&tokens[r.sharedId]&&!(r.audio>=((r.item&&r.item.lines)||[]).length));
      if(half){await uploadAudio(half,say,persist);made++;continue}
      seedMsg(`${where}: ${T.seedChecking} (${k+1}/${jobs.length})`);
      const j=await shareFetch(`/api/sets?mode=${mode}&lv=${book.lv}&ch=${c.n}`);
      if((j.sets||[]).some(x=>mode!=="listen"||!gtts||x.audio>0)){skipped++;continue}
      seedMsg(`${where}: ${T.generating} (${k+1}/${jobs.length})`);
      const rec=await makeSetFor(ctx,mode,{rgenre:"any",rlen:"m",lkind:"any"});
      const res=await shareFetch("/api/sets",{method:"POST",body:JSON.stringify({mode,lv:book.lv,ch:c.n,by,set:cleanShared(mode,rec)})});
      if(res.token){const t=store.json("kli.shareTokens",{});t[res.id]=res.token;store.put("kli.shareTokens",t)}
      rec.sharedId=res.id;persist(rec);
      if(mode==="listen"){if(gtts)await uploadAudio(rec,say,persist);else noAudio++}
      made++;
    }
    seedMsg(T.seedDone(made,skipped,noAudio));
  }catch(e){
    const k=e&&e.kind;
    seedMsg(k==="stopped"?T.seedStopped(made):`${T.seedFailed(made)} ${["pass","forbid","gone","down"].includes(k)?shErr(e):k==="other"?`${T.errOther} ${e.msg||""}`:k?errText(e):T.shAudioFail}`);
  }
  seeding=null;const b2=document.getElementById("seedbtn");if(b2&&CTX&&CTX.book)b2.textContent=T.seed(CTX.book.id);
  loadShared();
}
const OPTS={
 read:()=>[["rgenre",T.genre,[["any",T.any],["expo",T.g_expo],["news",T.g_news],["column",T.g_column],["essay",T.g_essay],["interview",T.g_interview]]],["rlen",T.length,[["m",T.len_m],["s",T.len_s],["l",T.len_l]]]],
 listen:()=>[["lkind",T.kind,[["any",T.any],["dialogue",T.l_dialogue],["news",T.l_news],["lecture",T.l_lecture],["interview",T.l_interview]]]],
 write:()=>[["wtask",T.task,[["essay",T.w_essay],["chart",T.w_chart],["fill",T.w_fill]]]]
};
const GENRE_KO={expo:"설명문",news:"신문 기사",column:"칼럼(논설)",essay:"수필",interview:"인터뷰 기사"};
const KIND_KO={dialogue:"두 사람의 대화",news:"뉴스 보도",lecture:"강연·강의",interview:"인터뷰"};
const LEN={s:[350,500],m:[600,800],l:[900,1200]};

function genSetup(){
  const cfg=store.json(`kli.cfg.${MODE}`,{});
  const opts=OPTS[MODE]().map(([id,l,ch])=>opt(id,l,ch,cfg[id]||ch[0][0])).join("");
  const key=hasAIKey();
  main.innerHTML=head()+settingsHTML()+shareSetHTML()+`<div class="ppanel">${opts}
   <div class="prow"><button class="pbtn primary" id="ggen" ${key?"":"disabled"}>${T.generate}</button><button class="pbtn" id="gcopy">${T.copyPrompt}</button><span class="pmsg" id="gmsg">${key?"":T.noKey}</span></div></div>
   ${libHTML(loadLib(),store.get(curKey()))}${sharedHTML()}<div id="pout"></div>`;
  evicted=0;
  bindSettings();bindShareSettings();loadShared();
  OPTS[MODE]().forEach(([id])=>document.getElementById(id).onchange=()=>{const c=store.json(`kli.cfg.${MODE}`,{});c[id]=val(id);store.put(`kli.cfg.${MODE}`,c)});
  document.getElementById("ggen").onclick=generate;
  document.getElementById("gcopy").onclick=copyPrompt;
  const list=loadLib(),cur=list.find(r=>r.id===store.get(curKey()))||list[0];
  if(cur&&cur.item)showSet(cur);else document.getElementById("pout").innerHTML=`<p class="empty">${T.emptyHint}</p>`;
  const sel=document.getElementById("glib");
  if(sel){
    sel.onchange=()=>{store.set(curKey(),sel.value);stopAudio();const r=loadLib().find(x=>x.id===sel.value);if(r)showSet(r)};
    document.getElementById("gretry").onclick=()=>{
      const r=loadLib().find(x=>x.id===sel.value);if(!r)return;
      if(MODE==="write"&&(r.fb||(r.draft&&JSON.stringify(r.draft).replace(/[\s"{}:ab,]/g,"")))&&!confirm(T.retryAsk))return;
      resetSet(r);stopAudio();genSetup();
    };
    document.getElementById("gdel").onclick=()=>{if(!confirm(T.delAsk))return;deleteSet(sel.value);stopAudio();genSetup()};
    const sh=document.getElementById("gshare");
    if(sh)sh.onclick=()=>{const r=loadLib().find(x=>x.id===sel.value);if(r)shareSet(r,sh,document.getElementById("glibmsg"))};
  }
}
function choice(id,map){const v=val(id);return v==="any"?pick(Object.keys(map)):v}
function request(){
  const I=chapterInfo(CTX);
  if(MODE==="read"){
    const g=choice("rgenre",GENRE_KO),len=LEN[val("rlen")];
    const plan=planTypes("read"),spin=pickSpin();
    return {I,genre:g,plan,spin,user:infoText(I)+`\n\nWrite a new reading set: a ${GENRE_KO[g]} of about ${len[0]}–${len[1]} Korean characters on this chapter's theme, in written style (-다 체 for expository texts and articles). Then TOPIK II-style multiple-choice questions on it.\n${qRules("read",plan)}`+levelText(I,"read")+spinText(spin,I)+avoidLine()};
  }
  if(MODE==="listen"){
    const k=choice("lkind",KIND_KO);
    const plan=planTypes("listen"),spin=pickSpin(k);
    return {I,kind:k,plan,spin,user:infoText(I)+`\n\nWrite a new listening set: a ${KIND_KO[k]} script on this chapter's theme, about 1–2 minutes when read aloud (roughly 400–600 characters), in natural spoken Korean for that situation. It will be read aloud by text-to-speech, so write numbers the way they are said and avoid symbols. Then TOPIK II listening-style multiple-choice questions on it.\n${qRules("listen",plan)}`+levelText(I,"listen")+spinText(spin,I)+avoidLine()};
  }
  const t=val("wtask");
  const how={essay:"a TOPIK Q54-style essay task (600–700 characters, about 50 minutes) on a debatable or reflective question from this chapter's theme, with 2–3 points the essay must cover. Leave data empty.",
    chart:"a TOPIK Q53-style task (200–300 characters, about 20 minutes): describe a survey or statistics on this chapter's theme. Fill data with a title, a unit and 3–8 data points, plus 1–3 notes such as causes or a forecast. Leave points empty.",
    fill:"a TOPIK Q51/52-style task (about 10 minutes): a short notice, message or explanatory paragraph on this chapter's theme with two blanks (㉠) and (㉡), each needing one clause the learner writes. Leave points and data empty; set min_chars 0 and max_chars 0."}[t];
  return {I,task:t,user:infoText(I)+`\n\nWrite ${how}`+avoidLine()};
}
// runs fn with another chapter and tab as the current one; only for code that doesn't wait, so a click
// elsewhere on the page in the meantime can't mix the two up
function withCtx(ctx,mode,fn){const m=MODE,c=CTX;MODE=mode;CTX=ctx;try{return fn()}finally{MODE=m;CTX=c}}
// makes one set for a chapter and tab and keeps it in that chapter's saved sets
async function makeSetFor(ctx,mode,over){
  const r=withCtx(ctx,mode,()=>{VAL_OVERRIDE=over||null;try{return request()}finally{VAL_OVERRIDE=null}});
  const item=await llm({system:sysPrompt(r.I),user:r.user,schema:SCHEMA[mode]});
  if(mode==="write")item.task=r.task;
  let dropped=0;
  if(r.plan)dropped=await buildQuestions(r.I,item,mode,r.plan);
  return withCtx(ctx,mode,()=>{
    remember(item.title,item.summary);if(r.spin)rememberSpin(r.spin);
    const rec={item,sel:{},checked:false,v:2,dropped,spin:r.spin};addToLib(rec);return rec;
  });
}
async function generate(){
  const btn=document.getElementById("ggen"),msg=document.getElementById("gmsg");
  btn.disabled=true;msg.textContent=T.generating;
  try{await makeSetFor(CTX,MODE);genSetup()}
  catch(e){msg.innerHTML=errText(e)}
  btn.disabled=false;
}
// Copy-prompt text in the site's language. The passage and questions Claude writes stay Korean;
// the request, the chapter labels and the language of explanations follow the language setting.
const CP={
en:{
 level5:"Make it genuinely 5급, not 5급 words in 3~4급 sentences: long sentences with embedded clauses, every chapter grammar point plus other advanced forms (such as -(으)ㅁ에도 불구하고, -기 마련이다, -는 셈이다), abstract written vocabulary used naturally, no numbered 첫째/둘째 points, and leave something for me to infer.",
 intro:lv=>`I'm studying Korean at Yonsei Korean Language Institute, level ${lv}급.`,
 book:(b,lv)=>`Textbook: 새 연세한국어 어휘와 문법 ${b} (Yonsei Korean Language Institute, level ${lv}급)`,
 chapter:(n,t,tr)=>`Chapter ${n}: ${t} (${tr})`,unit:(id,t)=>`Unit ${id}: ${t}`,grammar:"Grammar",vocab:"Vocabulary",
 read:(g,a,b)=>`Please write a new ${g.toLowerCase()} in Korean (about ${a}–${b} characters) on this chapter's theme, using as many of the chapter's words and grammar points as fit naturally, and bold them. Then give me 5 TOPIK II-style multiple-choice questions in Korean, each asking exactly one thing (main idea, detail, inference, fill the blank, meaning or attitude). If you use a fill-in-the-blank question, mark the blank in the text as ( ㉠ ). Don't show the answers. When I reply with mine, grade them and explain in English, quoting the choices rather than numbering them, and give me an English translation.`,
 listen:k=>`Please write a ${k.toLowerCase()} listening script in Korean (about 1–2 minutes spoken) on this chapter's theme, using the chapter's words and grammar. First list 5 TOPIK II listening-style multiple-choice questions in Korean, each asking exactly one thing, then put the script at the very end so I can play it with text-to-speech before reading it. When I reply with my answers, grade them and explain in English, quoting the choices rather than numbering them.`,
 write:d=>`Please give me ${d} on this chapter's theme, in Korean. Wait for my answer. Then give an estimated TOPIK score, list every correction (paying close attention to particles, word choice and collocations), say which chapter words and grammar I used, and write a model answer. Explain in English.`,
 tasks:{essay:"a TOPIK Q54-style essay task (600–700 characters)",chart:"a TOPIK Q53-style data description task (200–300 characters), with the data as a table",fill:"a TOPIK Q51/52-style fill-in task with blanks (㉠) and (㉡)"},
 spin:"For variety, build it around these picks, and let each person's background and personality shape their opinion and experience:",
 avoid:t=>`Earlier sets for this chapter covered these, so don't repeat their topic, situation or main point: ${t}`
},
ja:{
 level5:"5級の単語を3〜4級の文に入れただけではなく、本当に5級のレベルにしてください。節が埋め込まれた長い文、この課のすべての文法と他の上級文法（-(으)ㅁ에도 불구하고、-기 마련이다、-는 셈이다 など）、自然に使われた抽象的な書き言葉の語彙を使い、첫째/둘째 のような番号付けはせず、推論の余地を残してください。",
 intro:lv=>`延世大学韓国語学堂の${lv}級で韓国語を勉強しています。`,
 book:(b,lv)=>`教科書：새 연세한국어 어휘와 문법 ${b}（延世大学韓国語学堂 ${lv}級）`,
 chapter:(n,t,tr)=>`第${n}課：${t}（${tr}）`,unit:(id,t)=>`${id}：${t}`,grammar:"文法",vocab:"語彙",
 read:(g,a,b)=>`この課のテーマで、新しい${g}を韓国語で書いてください（約${a}〜${b}字）。この課の単語と文法をできるだけ自然に使い、太字にしてください。そのあと、TOPIK II形式の4択問題を韓国語で5問出してください。1問で問うことは1つだけにしてください（主旨、内容一致、推論、空欄補充、意味、態度のどれか）。空欄補充を出す場合は、本文の空欄を ( ㉠ ) と書いてください。答えはまだ見せないでください。私が答えたら採点して日本語で解説してください。選択肢は番号ではなく、その文を引用して示してください。日本語訳もつけてください。`,
 listen:k=>`この課のテーマで、${k}の聞き取り用スクリプトを韓国語で書いてください（読み上げて1〜2分程度）。この課の単語と文法を使ってください。先にTOPIK II聞き取り形式の4択問題を韓国語で5問、1問で1つのことだけを問う形で出し、スクリプトは最後に置いてください。読む前に音声読み上げで聞きたいからです。私が答えたら採点して日本語で解説してください。選択肢は番号ではなく、その文を引用して示してください。`,
 write:d=>`この課のテーマで、${d}を韓国語で出してください。私の答えを待ってください。そのあと、TOPIKの推定点数、すべての添削（特に助詞、語彙の選択、コロケーション）、使えたこの課の単語と文法、模範解答を出してください。説明は日本語でお願いします。`,
 tasks:{essay:"TOPIK 54番形式の作文課題（600〜700字）",chart:"TOPIK 53番形式の資料説明課題（200〜300字、資料は表で）",fill:"TOPIK 51・52番形式の文完成課題（空欄は (㉠) と (㉡)）"},
 spin:"変化をつけるため、次の設定で作ってください。登場人物の背景と性格が、意見や経験に表れるようにしてください：",
 avoid:t=>`この課のこれまでのセットでは次の内容を扱ったので、話題・場面・要点が重ならないようにしてください：${t}`
},
zh:{
 level5:"请写出真正的5级水平，而不是把5级单词放进3~4级的句子里：多用带有定语从句的长句，用上本课的全部语法和其他高级语法（如 -(으)ㅁ에도 불구하고、-기 마련이다、-는 셈이다），自然地使用抽象的书面词汇，不要用 첫째/둘째 这样的编号，并留出需要推断的内容。",
 intro:lv=>`我在延世大学韩国语学堂学习韩语，现在是${lv}级。`,
 book:(b,lv)=>`教材：새 연세한국어 어휘와 문법 ${b}（延世大学韩国语学堂 ${lv}级）`,
 chapter:(n,t,tr)=>`第${n}课：${t}（${tr}）`,unit:(id,t)=>`${id}：${t}`,grammar:"语法",vocab:"词汇",
 read:(g,a,b)=>`请根据本课主题，用韩语写一篇新的${g}（约${a}–${b}字），尽量自然地使用本课的单词和语法，并把它们加粗。然后用韩语出5道TOPIK II形式的四选一题，每道题只考一个点（主旨、细节、推断、填空、含义或态度）。如果出填空题，请在文中用 ( ㉠ ) 标出空格。先不要给出答案。等我回答后再批改，用中文解析，引用选项内容而不是用编号指代选项，并附上中文翻译。`,
 listen:k=>`请根据本课主题，用韩语写一段${k}的听力原文（朗读约1–2分钟），使用本课的单词和语法。先用韩语列出5道TOPIK II听力形式的四选一题，每道题只考一个点，再把原文放在最后，这样我可以先用语音朗读听一遍再看。等我回答后再批改，用中文解析，引用选项内容而不是用编号指代选项。`,
 write:d=>`请根据本课主题，用韩语给我出${d}。等我作答。然后给出TOPIK估计分数，列出所有修改（特别注意助词、用词和搭配），说明我用到了哪些本课单词和语法，并写一篇范文。请用中文说明。`,
 tasks:{essay:"一道TOPIK第54题形式的作文题（600–700字）",chart:"一道TOPIK第53题形式的图表说明题（200–300字，数据用表格给出）",fill:"一道TOPIK第51–52题形式的句子填空题（空格为 (㉠) 和 (㉡)）"},
 spin:"为了增加变化，请按以下设定来写，并让人物的背景和性格影响他们的看法和经历：",
 avoid:t=>`本课之前的题组写过这些内容，请不要重复它们的话题、情境或要点：${t}`
},
tw:{
 level5:"請寫出真正的5級程度，而不是把5級單字放進3~4級的句子裡：多用帶有修飾子句的長句，用上本課的全部文法和其他高級文法（如 -(으)ㅁ에도 불구하고、-기 마련이다、-는 셈이다），自然地使用抽象的書面詞彙，不要用 첫째/둘째 這樣的編號，並留下需要推論的內容。",
 intro:lv=>`我在延世大學韓國語學堂學習韓語，現在是${lv}級。`,
 book:(b,lv)=>`教材：새 연세한국어 어휘와 문법 ${b}（延世大學韓國語學堂 ${lv}級）`,
 chapter:(n,t,tr)=>`第${n}課：${t}（${tr}）`,unit:(id,t)=>`${id}：${t}`,grammar:"文法",vocab:"詞彙",
 read:(g,a,b)=>`請根據本課主題，用韓語寫一篇新的${g}（約${a}–${b}字），儘量自然地使用本課的單字和文法，並把它們加粗。然後用韓語出5道TOPIK II形式的四選一題，每道題只考一個點（主旨、細節、推斷、填空、含義或態度）。如果出填空題，請在文中用 ( ㉠ ) 標出空格。先不要給出答案。等我回答後再批改，用繁體中文（台灣用語）解析，引用選項內容而不是用編號指代選項，並附上繁體中文（台灣用語）翻譯。`,
 listen:k=>`請根據本課主題，用韓語寫一段${k}的聽力原文（朗讀約1–2分鐘），使用本課的單字和文法。先用韓語列出5道TOPIK II聽力形式的四選一題，每道題只考一個點，再把原文放在最後，這樣我可以先用語音朗讀聽一遍再看。等我回答後再批改，用繁體中文（台灣用語）解析，引用選項內容而不是用編號指代選項。`,
 write:d=>`請根據本課主題，用韓語給我出${d}。等我作答。然後給出TOPIK估計分數，列出所有修改（特別注意助詞、用詞和搭配），說明我用到了哪些本課單字和文法，並寫一篇範文。請用繁體中文（台灣用語）說明。`,
 tasks:{essay:"一道TOPIK第54題形式的作文題（600–700字）",chart:"一道TOPIK第53題形式的圖表說明題（200–300字，資料用表格給出）",fill:"一道TOPIK第51–52題形式的句子填空題（空格為 (㉠) 和 (㉡)）"},
 spin:"為了增加變化，請按以下設定來寫，並讓人物的背景和性格影響他們的看法和經歷：",
 avoid:t=>`本課之前的題組寫過這些內容，請不要重複它們的話題、情境或要點：${t}`
},
tr:{
 level5:"Gerçekten 5급 düzeyinde olsun, 3~4급 cümlelere 5급 kelimeler serpiştirilmiş değil: iç içe yan cümleli uzun cümleler, bölümün tüm dilbilgisi yapıları ve başka ileri yapılar (örneğin -(으)ㅁ에도 불구하고, -기 마련이다, -는 셈이다), doğal kullanılmış soyut yazı dili kelimeleri; 첫째/둘째 gibi numaralı maddeler olmasın ve çıkarım yapmam gereken bir şey bırak.",
 intro:lv=>`Yonsei Üniversitesi Kore Dili Enstitüsü'nde ${lv}급 seviyesinde Korece öğreniyorum.`,
 book:(b,lv)=>`Ders kitabı: 새 연세한국어 어휘와 문법 ${b} (Yonsei Kore Dili Enstitüsü, ${lv}급)`,
 chapter:(n,t,tr)=>`${n}. bölüm: ${t} (${tr})`,unit:(id,t)=>`${id}. ünite: ${t}`,grammar:"Dilbilgisi",vocab:"Kelimeler",
 read:(g,a,b)=>`Lütfen bu bölümün konusunda Korece yeni bir metin yaz (${g.toLocaleLowerCase("tr")}, yaklaşık ${a}–${b} karakter). Bölümün kelimelerini ve dilbilgisi yapılarını doğal olduğu kadar çok kullan ve kalın yaz. Sonra Korece 5 tane TOPIK II tarzı çoktan seçmeli soru sor; her soru yalnızca tek bir şeyi sorsun (ana fikir, ayrıntı, çıkarım, boşluk doldurma, anlam ya da tutum). Boşluk doldurma sorusu kullanırsan boşluğu metinde ( ㉠ ) olarak işaretle. Cevapları gösterme. Ben cevaplarımı yazınca puanla ve Türkçe açıkla; şıkları numarayla değil metinlerini alıntılayarak belirt ve Türkçe çeviri de ver.`,
 listen:k=>`Lütfen bu bölümün konusunda Korece bir dinleme metni yaz (${k.toLocaleLowerCase("tr")}, sesli okununca 1–2 dakika), bölümün kelimelerini ve dilbilgisini kullan. Önce Korece 5 tane TOPIK II dinleme tarzı çoktan seçmeli soru yaz, her biri yalnızca tek bir şeyi sorsun; metni en sona koy ki okumadan önce seslendirmeyle dinleyebileyim. Ben cevaplarımı yazınca puanla ve Türkçe açıkla; şıkları numarayla değil metinlerini alıntılayarak belirt.`,
 write:d=>`Lütfen bu bölümün konusunda Korece ${d} ver. Cevabımı bekle. Sonra tahmini TOPIK puanını ver, tüm düzeltmeleri listele (özellikle eklere (조사), kelime seçimine ve eşdizimlere dikkat et), kullandığım bölüm kelimelerini ve dilbilgisini söyle ve örnek bir cevap yaz. Açıklamaları Türkçe yap.`,
 tasks:{essay:"TOPIK 54. soru tarzında bir kompozisyon görevi (600–700 karakter)",chart:"TOPIK 53. soru tarzında bir veri açıklama görevi (200–300 karakter, veriler tablo halinde)",fill:"TOPIK 51–52. soru tarzında, (㉠) ve (㉡) boşluklu bir cümle tamamlama görevi"},
 spin:"Çeşitlilik için şu seçimlere göre kur; kişilerin geçmişi ve kişiliği görüşlerine ve yaşadıklarına yansısın:",
 avoid:t=>`Bu bölümün önceki setleri şunları işledi; konularını, durumlarını ve ana fikirlerini tekrarlama: ${t}`
}
};
function copyText(r){
  const C=CP[L]||CP.en,I=r.I;
  const info=[C.book(I.book,I.lv),C.chapter(I.n,I.title,I.en),...I.units.map((u,i)=>`${C.unit(`${I.n}-${i+1}`,u.title)}\n  ${C.grammar}: ${u.grammar.join("; ")}\n  ${C.vocab}: ${u.vocab.join(", ")}`)].join("\n");
  let ask;
  if(MODE==="read"){const len=LEN[val("rlen")];ask=C.read(`${T["g_"+r.genre]}${L==="en"?"":` (${GENRE_KO[r.genre]})`}`,len[0],len[1])}
  else if(MODE==="listen")ask=C.listen(`${T["l_"+r.kind]}${L==="en"?"":` (${KIND_KO[r.kind]})`}`);
  else ask=C.write(C.tasks[r.task]);
  const h=histLines();
  const sp=r.spin?`\n${C.spin}\n${spinLines(r.spin,I).map(l=>"- "+l).join("\n")}`:"";
  const lvl=+I.lv===5&&MODE!=="write"&&C.level5?`\n${C.level5}`:"";
  return `${C.intro(I.lv)}\n${info}\n\n${ask}${lvl}${sp}`+(h.length?`\n${C.avoid(h.join(" / "))}`:"");
}
function copyPrompt(){
  const text=copyText(request());
  const done=()=>{document.getElementById("gmsg").textContent=T.copied};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(done,()=>fallbackCopy(text,done));else fallbackCopy(text,done);
}
function fallbackCopy(text,done){const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}ta.remove();done()}
function showSet(rec){
  const out=document.getElementById("pout");
  if(MODE!=="write")checkSaved(rec);
  if(MODE==="read")readView(out,rec);else if(MODE==="listen")listenView(out,rec);else writeView(out,rec);
}

// ---- question checks: one type per question, answers by text, no numbered explanations ----
const QRULES={
 main_idea:"asks for the main idea or topic (e.g. 이 글의 중심 내용으로 가장 알맞은 것을 고르십시오.)",
 detail:"asks which choice matches the content (e.g. 들은 내용과 같은 것을 고르십시오.)",
 inference:"asks what can be inferred, such as the reason, purpose or what comes next (e.g. 이 글을 통해 알 수 있는 것을 고르십시오.)",
 fill_blank:"asks what fits the blank ( ㉠ ), which appears exactly once in the text (e.g. ( ㉠ )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.)",
 meaning:"asks what a phrase means, quoting a phrase that appears word for word in the text (e.g. '…'의 의미로 가장 알맞은 것을 고르십시오.)",
 attitude:"asks about the writer's or speaker's attitude or feeling (e.g. 글쓴이의 태도로 가장 알맞은 것을 고르십시오.)"
};
function planTypes(mode){
  const extra=mode==="read"?["fill_blank","meaning","attitude","detail"]:["detail","attitude","meaning"];
  return ["main_idea","detail","inference",...shuffle(extra).slice(0,2)];
}
function qRules(mode,plan){
  return `Write exactly ${plan.length} questions, in this order, one per type: ${plan.join(", ")}.
Each question asks exactly one thing, in one sentence: never join two questions or two instructions in one item.
Types: ${plan.filter((t,i)=>plan.indexOf(t)===i).map(t=>`${t} ${QRULES[t]}`).join("; ")}.
${mode==="read"?(plan.includes("fill_blank")?"Mark the blank in the passage as ( ㉠ ), exactly once, and don't mark it with ** or any circled number like ①–④. ":"Don't put any blank in the passage. "):"Listening has no fill-in-the-blank questions. "}Give 4 different choices per question and put the correct one's exact text in answer. In explanations, quote the choices' text; never refer to them by number, letter or position, because the page shuffles them.`;
}
const NUMREF=/[①②③④⑤]|\b(?:option|choice|answer|alternative)\s*#?\(?\s*(?:[1-5]|[a-e])\b|\(\s*(?:[1-5]|[a-d])\s*\)|\b(?:first|second|third|fourth|last)\s+(?:option|choice|answer)\b|(?:選択肢|选项|선택지|보기|答案|seçenek|şık)\s*[1-5a-eA-E]|[1-5]\s*(?:번|番|号|つ目)|第\s*[一二三四1-5]\s*(?:个|項|项|番)|\b[1-5]\.\s*(?:seçenek|şık)|(?:첫|두|세|네)\s*번째/i;
const unquote=s=>String(s).replace(/'[^']*'|‘[^’]*’|“[^”]*”|"[^"]*"|「[^」]*」|『[^』]*』/g," ");
const quotes=s=>[...String(s).matchAll(/'([^']+)'|‘([^’]+)’|“([^”]+)”|"([^"]+)"|「([^」]+)」|『([^』]+)』/g)].map(m=>m.slice(1).find(Boolean));
const ASK=/(고르십시오|고르세요|답하십시오\s*$|무엇|어느|어떤|어떻|왜|누구|언제|어디|몇|것은\s*$|습니까\s*$|까\s*$)/;
function askCount(q){
  return unquote(q).split(/[.?!。？]+/).map(x=>x.trim()).filter(x=>x&&ASK.test(x)&&!/^다음을\s*(듣고|읽고)/.test(x)).length;
}
function setText(item){return String(item.passage||(item.lines||[]).map(l=>l.text).join("\n")).replace(/\*\*/g,"")}
// returns a problem key from T.qp, or "" when the question is fine
function qProblem(q,text,mode,want,legacy){
  if(!q||!q.question||!q.explanation||!Array.isArray(q.options))return "empty";
  if(!legacy&&(!QTYPES.includes(q.type)||(want&&q.type!==want)||(mode==="listen"&&q.type==="fill_blank")))return "type";
  const opts=q.options.map(norm),ans=norm(q.answerText!=null?q.answerText:q.answer);
  if(q.options.length!==4||opts.some(o=>!o)||new Set(opts).size!==4||opts.filter(o=>o===ans).length!==1)return "options";
  if(askCount(q.question)>1)return "multi";
  const t=norm(text),marks=String(q.question).match(/[㉠㉡㉢①②③④⑤]/g)||[];
  if(q.type==="fill_blank"||marks.length){
    if(!marks.length||marks.some(m=>!text.includes(m)))return "blank";
    if(!legacy&&(q.type!=="fill_blank"||marks.some(m=>m!=="㉠")||text.split("㉠").length!==2))return q.type==="fill_blank"?"blank":"multi";
  }
  if(q.type==="meaning"){const qs=quotes(q.question);if(!qs.length||!qs.some(x=>t.includes(norm(x))))return "quote"}
  if(NUMREF.test(q.explanation))return "numref";
  return "";
}
// shuffle the choices and point answer at the right one; keeps the correct text in answerText
function finalize(q){
  const at=q.answerText!=null?q.answerText:q.answer;
  const opts=shuffle(q.options);
  return {type:q.type,question:q.question,options:opts,answer:opts.findIndex(o=>norm(o)===norm(at)),answerText:at,explanation:q.explanation};
}
// keeps good questions; asks Claude again only for the ones that failed, at most twice
async function repairQuestions(I,item,slots,mode){
  const text=setText(item);let dropped=0;
  for(let round=0;round<2&&slots.some(s=>!s.q);round++){
    const need=slots.filter(s=>!s.q),plan=need.map(s=>s.want||"detail");
    const keep=slots.filter(s=>s.q).map(s=>s.q.question);
    const out=await llm({system:sysPrompt(I),schema:S({questions:Q()}),
      user:infoText(I)+`\n\nHere is the ${mode==="read"?"reading passage":"listening script"} you wrote:\n<text>\n${text}\n</text>\n${keep.length?`\nThese questions are already set, so don't repeat them:\n${keep.join("\n")}\n`:""}\n${qRules(mode,plan).replace(/Mark the blank in the passage[^.]*\.|Don't put any blank in the passage\./,"")}`});
    const got=out.questions||[];
    need.forEach((s,i)=>{const q=got[i];if(q&&!qProblem(q,text,mode,s.want))s.q=q});
  }
  slots.forEach(s=>{if(!s.q)dropped++});
  return dropped;
}
async function buildQuestions(I,item,mode,plan){
  const text=setText(item),raw=item.questions||[];
  // with ( ㉠ ) in the passage, keep a fill_blank slot so the blank gets asked about
  if(mode==="read"&&text.includes("㉠")&&!plan.includes("fill_blank"))plan[plan.length-1]="fill_blank";
  const slots=plan.map((want,i)=>{const q=raw[i];return {want,q:q&&!qProblem(q,text,mode,want)?q:null}});
  const dropped=await repairQuestions(I,item,slots,mode);
  item.questions=slots.filter(s=>s.q).map(s=>finalize(s.q));
  return dropped;
}
// saved sets from before these checks: keep the answer key, flag what fails, offer to replace
function checkSaved(rec){
  if(!rec.item||!rec.item.questions||rec.v===2)return;
  const text=setText(rec.item);
  rec.item.questions.forEach(q=>{if(q.answerText==null&&Number.isInteger(q.answer))q.answerText=q.options[q.answer];q.flag=qProblem(q,text,MODE,null,true)});
  rec.v=2;save(rec);
}
async function replaceFlagged(rec,redraw,msgEl){
  const I=chapterInfo(CTX),it=rec.item,text=setText(it);
  const bad=it.questions.map((q,i)=>q.flag?i:-1).filter(i=>i>=0);
  const cycle=["detail","inference","main_idea","attitude","meaning"];
  const slots=bad.map((i,k)=>({i,want:MODE==="read"&&text.includes("㉠")&&/㉠/.test(it.questions[i].question)?"fill_blank":cycle[k%cycle.length],q:null}));
  msgEl.textContent=T.replacing;
  try{
    const dropped=await repairQuestions(I,it,slots,MODE);
    const fresh=new Map(slots.filter(s=>s.q).map(s=>[s.i,finalize(s.q)]));
    it.questions=it.questions.map((q,i)=>fresh.has(i)?fresh.get(i):q).filter((q,i)=>!bad.includes(i)||fresh.has(i));
    rec.sel={};rec.checked=false;rec.dropped=dropped;save(rec);redraw();
  }catch(e){msgEl.innerHTML=errText(e)}
}

// ---- shared question block ----
function questionsHTML(item,rec){
  const nbad=item.questions.filter(q=>q.flag).length;
  return (nbad?`<div class="pwarn"><p>${T.legacyNote(nbad)}</p>${hasAIKey()?`<div class="prow"><button class="pbtn" id="qfix">${T.replaceBad}</button><span class="pmsg" id="qfixmsg"></span></div>`:`<p class="pnote">${T.needKey}</p>`}</div>`:"")+
   (rec.dropped?`<p class="pnote">${T.droppedNote(rec.dropped)}</p>`:"")+
   `<ol class="pqlist">${item.questions.map((q,i)=>`<li>${q.type&&T.qt[q.type]?`<span class="tag">${T.qt[q.type]}</span>`:""}${q.flag?` <span class="pflag">⚠ ${T.flagged} ${T.qp[q.flag]||q.flag}</span>`:""}<p lang="ko">${esc(q.question)}</p><div class="opts">${q.options.map((o,j)=>{
    let cls="opt";if(rec.sel[i]===j)cls+=" sel";if(rec.checked){if(j===q.answer)cls+=" right";else if(rec.sel[i]===j)cls+=" bad"}
    return `<button class="${cls}" data-q="${i}" data-o="${j}" lang="ko" ${rec.checked?"disabled":""}><span class="k">${"①②③④"[j]||j+1}</span>${esc(o)}</button>`}).join("")}</div>
    ${rec.checked?`<div class="pexp">${esc(q.explanation)}</div>`:""}</li>`).join("")}</ol>
   ${rec.checked?`<div class="pscore">${T.score(item.questions.filter((q,i)=>rec.sel[i]===q.answer).length,item.questions.length)}</div>`:`<div class="prow"><button class="pbtn primary" id="qcheck">${T.checkAnswers}</button></div>`}`;
}
function bindQuestions(out,rec,redraw){
  out.querySelectorAll(".opt[data-q]").forEach(b=>b.onclick=()=>{rec.sel[b.dataset.q]=+b.dataset.o;save(rec);
    out.querySelectorAll(`.opt[data-q="${b.dataset.q}"]`).forEach(x=>x.classList.toggle("sel",x===b))});
  const c=out.querySelector("#qcheck");if(c)c.onclick=()=>{rec.checked=true;save(rec);redraw()};
  const f=out.querySelector("#qfix");if(f)f.onclick=()=>{f.disabled=true;replaceFlagged(rec,redraw,out.querySelector("#qfixmsg"))};
}
// the picks behind a set, shown once the answers are checked so they don't give anything away
function spinTags(rec){
  const sp=rec.spin;if(!sp||!rec.checked)return "";
  return `<p class="pspin" lang="ko">${[sp.angle,sp.tone,...sp.people.map(p=>`${p.persona} (${p.traits.join("·")})`)].map(x=>`<span class="tag">${esc(x)}</span>`).join(" ")}</p>`;
}
function glossHTML(item){
  return item.glossary&&item.glossary.length?`<details class="pgloss"><summary>${T.glossary}</summary><ul>${item.glossary.map(g=>`<li><b lang="ko">${esc(g.word)}</b> ${esc(g.meaning)}</li>`).join("")}</ul></details>`:"";
}
function grammarHTML(item){
  const t=norm(setText(item).replace(/\*\*/g,""));
  const g=(item.grammar_used||[]).filter(x=>x&&x.form&&x.quote&&t.includes(norm(x.quote)));
  return g.length?`<details class="pgloss"><summary>${T.grammarUsed}</summary><ul>${g.map(x=>`<li><b lang="ko">${esc(x.form)}</b> <span lang="ko">${hlAI(x.quote)}</span></li>`).join("")}</ul></details>`:"";
}
function trHTML(item){
  return `<details class="pgloss"><summary>${T.showTr}</summary>${paras(item.translation)}</details>`;
}

// ---- reading ----
function readView(out,rec){
  const it=rec.item,hl=store.get("kli.hl")!=="0";
  out.innerHTML=`<article class="passage ${hl?"":"nohl"}" lang="ko"><div class="ptitle"><h3>${esc(it.title)}</h3><span class="tag">${esc(it.genre)}</span></div>${paras(it.passage)}${spinTags(rec)}</article>
   <div class="prow"><label class="pck"><input type="checkbox" id="rhl" ${hl?"checked":""}> ${T.highlights}</label></div>
   ${glossHTML(it)}${rec.checked?grammarHTML(it)+trHTML(it):""}${questionsHTML(it,rec)}`;
  out.querySelector("#rhl").onchange=e=>{store.set("kli.hl",e.target.checked?"1":"0");out.querySelector(".passage").classList.toggle("nohl",!e.target.checked)};
  bindQuestions(out,rec,()=>readView(out,rec));
}

// ---- listening ----
let voices=[];
function loadVoices(){if(!("speechSynthesis" in window))return;voices=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang))}
if("speechSynthesis" in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
const FEMALE=/female|여|yuna|sunhi|heami|seoyeon|jimin|sora|yujin/i,MALE=/male(?!.*female)|남|injoon|hyunsu|minsang|bongjin|gookmin/i;
function voiceFor(it,speaker){
  const sp=(it.speakers||[]).find(s=>s.name===speaker),g=sp?sp.gender:null;
  const idx=Math.max(0,(it.speakers||[]).findIndex(s=>s.name===speaker));
  let v=null;
  if(voices.length>1){
    const match=voices.filter(x=>g==="female"?FEMALE.test(x.name)&&!/male(?!.*female)/i.test(x.name.replace(/female/i,"")):g==="male"?MALE.test(x.name):false);
    v=match[0]||voices[idx%voices.length];
  }else v=voices[0]||null;
  // with one voice, separate speakers by pitch
  const pitch=voices.length>1&&v&&(g==="female"?FEMALE:MALE).test(v.name)?1:(g==="male"?0.8:g==="female"?1.15:1);
  return {v,pitch};
}
let playing=false,playToken=0;
// browser text-to-speech, used when there is no Google key or the Google call fails
function speakBrowser(it,lines,token,onDone){
  const rate=+(store.get("kli.rate")||"1");let i=0;
  const next=()=>{
    if(token!==playToken||i>=lines.length){if(token===playToken){playing=false;onDone&&onDone()}return}
    const ln=lines[i++],{v,pitch}=voiceFor(it,ln.speaker);
    const u=new SpeechSynthesisUtterance(ln.text.replace(/\*\*/g,""));
    u.lang="ko-KR";if(v)u.voice=v;u.rate=rate;u.pitch=pitch;
    u.onend=()=>setTimeout(next,350);u.onerror=()=>{playing=false;onDone&&onDone()};
    speechSynthesis.speak(u);
  };
  next();
}
// ---- Google Cloud Text-to-Speech (each user's own key) ----
const GTTS="https://texttospeech.googleapis.com/v1";
const gAudio=typeof Audio!=="undefined"?new Audio():null,audioCache=new Map();
// a tiny silent WAV, played inside the click so mobile browsers let the later audio play
const SILENT=(()=>{const b=new Uint8Array(46);const dv=new DataView(b.buffer);const w=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));
  w(0,"RIFF");dv.setUint32(4,38,true);w(8,"WAVEfmt ");dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,8000,true);dv.setUint32(28,16000,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,"data");dv.setUint32(40,2,true);
  return "data:audio/wav;base64,"+btoa(String.fromCharCode(...b))})();
function unlockAudio(){if(!gAudio)return;try{gAudio.src=SILENT;const p=gAudio.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
async function gFetch(url,init){
  let r;try{r=await fetch(url,init)}catch(e){throw new Error(T.errNet)}
  if(!r.ok){let m="HTTP "+r.status;try{const j=await r.json();if(j.error&&j.error.message)m=j.error.message}catch(e){}throw new Error(m)}
  return r.json();
}
// best Korean voices this key can use: Chirp 3 HD first, then Neural2, WaveNet, Standard
async function googleVoices(key){
  const c=store.json("kli.gvoices",null);if(c&&c.k===key.slice(-6))return c.v;
  const j=await gFetch(`${GTTS}/voices?languageCode=ko-KR&key=${encodeURIComponent(key)}`);
  const list=(j.voices||[]).filter(v=>(v.languageCodes||[]).includes("ko-KR"));
  const rank=n=>/Chirp3-HD/.test(n)?0:/Neural2/.test(n)?1:/Wavenet/i.test(n)?2:/Standard/.test(n)?4:3;
  const by=(g,pref)=>{const l=list.filter(v=>v.ssmlGender===g).sort((a,b)=>rank(a.name)-rank(b.name)||a.name.localeCompare(b.name)).map(v=>v.name);
    const top=l.filter(n=>rank(n)===rank(l[0]||""));const i=top.findIndex(n=>n.endsWith(pref));if(i>0)top.unshift(top.splice(i,1)[0]);return top};
  const v={female:by("FEMALE","-Kore"),male:by("MALE","-Charon")};
  if(!v.female.length&&!v.male.length)throw new Error("no Korean voices");
  store.put("kli.gvoices",{k:key.slice(-6),v});return v;
}
function gVoiceName(v,it,speaker){
  const sps=it.speakers||[],sp=sps.find(s=>s.name===speaker),g=sp&&sp.gender==="male"?"male":"female";
  const same=sps.filter(s=>(s.gender==="male"?"male":"female")===g),i=Math.max(0,same.indexOf(sp));
  const l=v[g].length?v[g]:v[g==="male"?"female":"male"];return l[i%l.length];
}
async function synth(key,text,name,rate){
  const k=name+"|"+rate+"|"+text;if(audioCache.has(k))return audioCache.get(k);
  const j=await gFetch(`${GTTS}/text:synthesize?key=${encodeURIComponent(key)}`,{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({input:{text},voice:{languageCode:"ko-KR",name},audioConfig:{audioEncoding:"MP3",speakingRate:rate}})});
  const src="data:audio/mp3;base64,"+j.audioContent;audioCache.set(k,src);return src;
}
function playSrc(src,rate){return new Promise(res=>{gAudio.onended=res;gAudio.onerror=res;gAudio.src=src;gAudio.defaultPlaybackRate=gAudio.playbackRate=rate||1;const p=gAudio.play();if(p&&p.catch)p.catch(res)})}
async function speakGoogle(it,lines,token,status){
  const key=store.get("kli.gttsKey"),rate=+(store.get("kli.rate")||"1"),v=await googleVoices(key);
  status(T.loadingAudio);
  const names=lines.map(ln=>gVoiceName(v,it,ln.speaker));
  const srcs=await Promise.all(lines.map((ln,i)=>synth(key,ln.text.replace(/\*\*/g,""),names[i],rate)));
  status(T.voicesUsed([...new Set(names)].join(", ")));
  for(const s of srcs){if(token!==playToken)return;await playSrc(s);await new Promise(r=>setTimeout(r,350))}
}
function stopAudio(){playToken++;playing=false;if("speechSynthesis" in window)speechSynthesis.cancel();if(gAudio)gAudio.pause()}
// a classmate's recording from the shared library: line by line, starting as soon as the first line arrives
const sharedAudio=new Map();
function sharedLine(id,i){
  const k=id+"|"+i;
  if(!sharedAudio.has(k))sharedAudio.set(k,shareBin(`/api/sets/${encodeURIComponent(id)}/audio/${i}`).then(b=>URL.createObjectURL(b),e=>{sharedAudio.delete(k);throw e}));
  return sharedAudio.get(k);
}
async function speakShared(id,idx,token){
  const rate=+(store.get("kli.rate")||"1"),ps=idx.map(i=>sharedLine(id,i));ps.forEach(p=>p.catch(()=>{}));
  for(const p of ps){const src=await p;if(token!==playToken)return;await playSrc(src,rate);await new Promise(r=>setTimeout(r,350))}
}
function speak(it,lines,status,onDone,shared){
  stopAudio();playing=true;const token=playToken;
  const browser=()=>{if("speechSynthesis" in window&&voices.length)speakBrowser(it,lines,token,onDone);else{playing=false;onDone&&onDone()}};
  if(shared&&gAudio){
    unlockAudio();status(T.shAudio);
    speakShared(shared.id,shared.idx,token).then(()=>{if(token===playToken){playing=false;onDone&&onDone()}},()=>{
      if(token!==playToken)return;status(T.shAudioErr);speak(it,lines,status,onDone)});
  }else if(store.get("kli.gttsKey")&&gAudio){
    unlockAudio();
    speakGoogle(it,lines,token,status).then(()=>{if(token===playToken){playing=false;onDone&&onDone()}},e=>{
      if(token!==playToken)return;status(T.ttsErr+" ("+esc(e.message)+")");browser()});
  }else browser();
}
function listenView(out,rec){
  const it=rec.item,sh=SHARE_API&&store.get("kli.sharePass")&&rec.sharedId&&gAudio&&rec.audio>=it.lines.length?rec.sharedId:null;
  const canPlay=!!sh||!!(store.get("kli.gttsKey")&&gAudio)||("speechSynthesis" in window&&voices.length>0);
  rec.plays=rec.plays||0;
  const script=`<div class="pscript" lang="ko">${it.lines.map((l,i)=>`<div class="pline"><button class="plink" data-l="${i}" aria-label="▶">▶</button><b>${esc(l.speaker)}</b> ${hlAI(l.text)}</div>`).join("")}</div>`;
  out.innerHTML=`<div class="pcard"><div class="ptitle"><h3 lang="ko">${rec.checked?esc(it.title):"🎧"}</h3><span class="tag" lang="ko">${esc(it.kind)}</span></div>${spinTags(rec)}
   ${canPlay?`<div class="prow"><button class="pbtn primary" id="lplay">${T.play}</button><label class="pf inline"><span>${T.speed}</span><select id="lrate">${["0.8","0.9","1","1.1","1.2"].map(r=>`<option ${r===(store.get("kli.rate")||"1")?"selected":""}>${r}</option>`).join("")}</select></label><span class="pmsg" id="lplays">${rec.plays?T.plays(rec.plays):""}</span></div><p class="pnote" id="lstatus"></p>`:`<p class="perr">${T.noVoice}</p>`}
   <details class="pgloss" id="lscript" ${rec.checked||!canPlay?"open":""}><summary>${T.script}</summary>${script}</details>
   ${rec.checked?glossHTML(it)+grammarHTML(it)+trHTML(it):""}</div>${questionsHTML(it,rec)}`;
  if(canPlay){
    const btn=out.querySelector("#lplay"),status=m=>{const el=out.querySelector("#lstatus");if(el)el.innerHTML=m};
    btn.onclick=()=>{
      if(playing){stopAudio();btn.textContent=T.play;return}
      btn.textContent=T.stop;rec.plays++;save(rec);out.querySelector("#lplays").textContent=T.plays(rec.plays);
      speak(it,it.lines,status,()=>{btn.textContent=T.play},sh&&{id:sh,idx:it.lines.map((l,i)=>i)});
    };
    out.querySelector("#lrate").onchange=e=>store.set("kli.rate",e.target.value);
    out.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{btn.textContent=T.stop;speak(it,[it.lines[+b.dataset.l]],status,()=>{btn.textContent=T.play},sh&&{id:sh,idx:[+b.dataset.l]})});
  }else out.querySelectorAll("[data-l]").forEach(b=>b.remove());
  bindQuestions(out,rec,()=>{stopAudio();listenView(out,rec)});
}

// ---- writing ----
let timer=null;
function count(s){return [String(s).replace(/\n/g,"").length,String(s).replace(/\s/g,"").length]}
function chartHTML(d){
  if(!d||!d.groups||!d.groups.length)return "";
  const max=Math.max(...d.groups.map(g=>g.value),1);
  return `<figure class="pchart"><figcaption lang="ko">${esc(d.title)}${d.unit?` (${esc(d.unit)})`:""}</figcaption>
   ${d.groups.map(g=>`<div class="pbarrow"><span lang="ko">${esc(g.label)}</span><div class="pbar"><i style="width:${100*g.value/max}%"></i></div><b>${esc(g.value)}</b></div>`).join("")}
   ${d.notes&&d.notes.length?`<ul lang="ko">${d.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`:""}</figure>`;
}
function writeView(out,rec){
  const it=rec.item,fill=it.task==="fill";
  rec.draft=rec.draft||(fill?{a:"",b:""}:"");
  out.innerHTML=`<div class="pcard"><div class="ptitle"><h3 lang="ko">${esc(it.title)}</h3><span class="tag">${esc(T["w_"+it.task]||"")}</span></div>
   <p class="pinst" lang="ko">${esc(it.instructions)}</p><div class="pprompt" lang="ko">${paras(it.prompt)}</div>
   ${it.points&&it.points.length?`<ul class="ppoints" lang="ko">${it.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`:""}
   ${chartHTML(it.data)}
   <p class="pnote">${it.max_chars?T.target(it.min_chars,it.max_chars)+" · ":""}${it.minutes?T.minutes(it.minutes):""}</p>
   ${it.tips&&it.tips.length?`<details class="pgloss"><summary>${T.tips}</summary><ul>${it.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></details>`:""}</div>
   <div class="pcard"><div class="sec-label">${T.yourAnswer}</div>
   ${fill?`<label class="pf"><span>㉠</span><input id="wa" lang="ko" value="${esc(rec.draft.a)}"></label><label class="pf"><span>㉡</span><input id="wb" lang="ko" value="${esc(rec.draft.b)}"></label>`
     :`<textarea id="wt" lang="ko" rows="12" spellcheck="false">${esc(rec.draft)}</textarea><div class="prow"><span class="pmsg" id="wc"></span><button class="pbtn ghost" id="wtimer">${T.timer}</button><span class="pmsg" id="wtv"></span></div>`}
   <div class="prow"><button class="pbtn primary" id="wfb">${T.feedback}</button><span class="pmsg" id="wmsg"></span></div></div>
   <div id="wout">${rec.fb?fbHTML(rec.fb):""}</div>`;
  const upd=()=>{if(fill)rec.draft={a:out.querySelector("#wa").value,b:out.querySelector("#wb").value};else{rec.draft=out.querySelector("#wt").value;const[c1,c2]=count(rec.draft);out.querySelector("#wc").textContent=T.chars(c1,c2)}save(rec)};
  out.querySelectorAll("#wa,#wb,#wt").forEach(x=>x.oninput=upd);if(!fill)upd();
  const tb=out.querySelector("#wtimer");
  if(tb)tb.onclick=()=>{
    if(timer){clearInterval(timer);timer=null;tb.textContent=T.timer;return}
    const t0=Date.now(),lim=(it.minutes||0)*60;tb.textContent=T.timerStop;
    timer=setInterval(()=>{const el=document.getElementById("wtv");if(!el){clearInterval(timer);timer=null;return}
      const s=Math.floor((Date.now()-t0)/1000),left=lim?lim-s:s,a=Math.abs(left);
      el.textContent=(left<0?"-":"")+Math.floor(a/60)+":"+String(a%60).padStart(2,"0");el.classList.toggle("over",lim&&left<0)},500);
  };
  out.querySelector("#wfb").onclick=async()=>{
    upd();const ans=fill?`㉠: ${rec.draft.a}\n㉡: ${rec.draft.b}`:rec.draft;
    if(!norm(ans.replace(/[㉠㉡:]/g,"")))return;
    const btn=out.querySelector("#wfb"),msg=out.querySelector("#wmsg");btn.disabled=true;msg.textContent=T.feedbackLoading;
    const I=chapterInfo(CTX),max={essay:50,chart:30,fill:10}[it.task];
    const rubric={essay:"TOPIK Q54 rubric out of 50: content and task completion 12, organization 12, language use 26.",chart:"TOPIK Q53 rubric out of 30: content and task completion 7, organization 7, language use 16.",fill:"Out of 10: 5 per blank, judged on fitting the context and natural, correct written Korean."}[it.task];
    try{
      const fb=await llm({system:sysPrompt(I),schema:SCHEMA.feedback,
        user:infoText(I)+`\n\nThe learner answered this writing task.\nTask: ${it.instructions}\n${it.prompt}\n${(it.points||[]).join("\n")}\n${it.data&&it.data.groups&&it.data.groups.length?"Data: "+JSON.stringify(it.data):""}\n\nLearner's answer:\n<answer>\n${ans}\n</answer>\n\nGrade it with the ${rubric} Set max_score to ${max}. List every error with a correction, paying close attention to particles, word choice and collocations, which advanced learners get wrong most. TOPIK writing expects written style (-다 체); flag spoken endings as register errors. Note which chapter words and grammar were used well.`});
      rec.fb=fb;save(rec);out.querySelector("#wout").innerHTML=fbHTML(fb);msg.textContent="";
    }catch(e){msg.innerHTML=errText(e)}
    btn.disabled=false;
  };
}
function fbHTML(f){
  return `<div class="pcard"><div class="pscore">${T.fbScore}: ${esc(f.score)} / ${esc(f.max_score)} <span class="tag" lang="ko">${esc(f.level)}</span></div><p>${esc(f.summary)}</p>
   ${f.corrections.length?`<div class="sec-label">${T.corrections}</div><ul class="pcorr">${f.corrections.map(c=>`<li><span class="tag">${esc(T.cat[c.category]||c.category)}</span> <del lang="ko">${esc(c.original)}</del> → <ins lang="ko">${esc(c.corrected)}</ins><div class="pnote">${esc(c.explanation)}</div></li>`).join("")}</ul>`:""}
   ${f.strengths.length?`<div class="sec-label">${T.strengths}</div><ul>${f.strengths.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`:""}
   ${f.improvements.length?`<div class="sec-label">${T.improve}</div><ul>${f.improvements.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`:""}
   ${f.used.length?`<div class="sec-label">${T.targetsUsed}</div><p lang="ko">${f.used.map(esc).join(" · ")}</p>`:""}
   <details class="pgloss" open><summary>${T.corrected}</summary><div lang="ko">${paras(f.corrected_text)}</div></details>
   <details class="pgloss"><summary>${T.modelAns}</summary><div lang="ko">${paras(f.model_answer)}</div></details></div>`;
}

// ---------- entry ----------
function rerender(){render(MODE,CTX)}
function render(mode,ctx){
  main=document.getElementById("main");
  if(mode!==MODE||!CTX||ctx.lv!==CTX.lv||ctx.n!==CTX.n){st.test=null;stopAudio();if(timer){clearInterval(timer);timer=null}}
  MODE=mode;CTX=ctx;L=P[ctx.lang]?ctx.lang:"en";T=P[L];
  if(!ctx.chapter){main.innerHTML="";return}
  if(mode==="test"){if(st.test)showQ();else testSetup()}
  else genSetup();
}
// The Anthropic SDK is bundled in vendor/ and only loaded the first time something is generated
window.PRACTICE={render,label:(lang,m)=>(P[lang]||P.en).modes[m],loadSdk:()=>import("./vendor/anthropic-sdk.js"),loadGeminiSdk:()=>import("./vendor/gemini-sdk.js")};
})();
