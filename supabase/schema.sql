-- Run this once in Supabase > SQL Editor.
create table if not exists projects (
  id bigint generated always as identity primary key,
  title text not null,
  summary text not null,
  problem text,
  built text,
  tags text[] not null default '{}',
  link text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  body text not null,
  created_at timestamptz not null default now()
);

alter table projects enable row level security;
alter table messages enable row level security;

-- Anyone can read projects. Only you (via the dashboard) can edit them.
create policy "projects are public" on projects for select using (true);
-- Anyone can send a message, but nobody can read them except you in the dashboard.
create policy "anyone can send a message" on messages for insert with check (true);

insert into projects (title, summary, problem, built, tags, link, title_ar, summary_ar, problem_ar, built_ar, sort_order) values
 ('Secure Chat', 'Real-time messaging with end-to-end encryption.', 'Private messages should not be readable by the server or the database admin.', 'A Next.js frontend and a Node.js/Express backend with MongoDB. JWT authentication and protected REST APIs, real-time messaging and presence with Socket.io, and client-side RSA key generation so private keys stay on the user''s device. Messages are stored encrypted.', '{Next.js,Express,MongoDB,Socket.io,JWT,RSA}', 'https://github.com/MalakMohamed18/secure-chat-app', 'دردشة آمنة', 'مراسلة فورية بتشفير من طرف إلى طرف.', 'الرسائل الخاصة يجب ألا يستطيع الخادم أو مدير قاعدة البيانات قراءتها.', 'واجهة Next.js وخادم Node.js/Express مع MongoDB. تسجيل دخول JWT وواجهات REST محمية، ومراسلة وحضور فوري عبر Socket.io، وإنشاء مفاتيح RSA في جهاز المستخدم فتبقى المفاتيح الخاصة عنده. وتُخزَّن الرسائل مشفّرة.', 1),
 ('Medical RAG', '1st place, governorate-level AI hackathon (5 days).', 'Getting reliable answers out of medical documents.', 'The web layer of a team project: a React.js frontend and Node.js backend with a database, connected through APIs to the AI retrieval and generation components.', '{React,Node.js,REST API,RAG}', null, 'Medical RAG', 'المركز الأول على مستوى المحافظة في هاكاثون ذكاء اصطناعي (5 أيام).', 'الحصول على إجابات موثوقة من المستندات الطبية.', 'الطبقة الويب في مشروع جماعي: واجهة React.js وخادم Node.js مع قاعدة بيانات، مربوطة عبر APIs بمكونات الاسترجاع والتوليد بالذكاء الاصطناعي.', 2),
 ('Healthcare Monitoring API', 'Laravel REST API for patients, IoT devices and alerts.', 'Tracking patients, connected devices and health alerts in one backend.', 'Patient and IoT device management, health-data processing and alert workflows. Supabase authentication with PostgreSQL, JWT validation on protected endpoints, and a Controllers, Services, Repositories, Models structure.', '{Laravel,PHP,PostgreSQL,Supabase,JWT}', null, 'واجهة مراقبة صحية', 'واجهة Laravel REST للمرضى وأجهزة IoT والتنبيهات.', 'تتبع المرضى والأجهزة المتصلة والتنبيهات الصحية في backend واحد.', 'إدارة المرضى وأجهزة IoT ومعالجة البيانات الصحية ومسارات التنبيه. مصادقة Supabase مع PostgreSQL، والتحقق من JWT في المسارات المحمية، وبنية Controllers وServices وRepositories وModels.', 3),
 ('Faqqa', 'AI layer of a business management platform for small shops (team project).', 'Shop owners need answers from their sales, stock and debt data, without wrong numbers.', 'Built the AI pipeline with Ollama and Qwen3: intent classification, schema and confidence validation, controlled tool routing, and replies grounded in verified business data. Also built the invoice and document OCR, with tests for Egyptian-Arabic queries.', '{TypeScript,Ollama,Qwen3,Zod,OCR}', 'https://github.com/MalakMohamed18/faqq-app', 'فقة', 'طبقة الذكاء الاصطناعي لمنصة إدارة أعمال للمحلات الصغيرة (مشروع جماعي).', 'أصحاب المحلات يحتاجون إجابات من بيانات المبيعات والمخزون والديون دون أرقام خاطئة.', 'بنيت مسار الذكاء الاصطناعي بـ Ollama وQwen3: تصنيف النية، والتحقق من الصيغة والثقة، وتوجيه الأدوات المضبوط، وردود مبنية على بيانات الأعمال الموثّقة. وبنيت أيضاً قراءة الفواتير والمستندات (OCR) مع اختبارات لاستفسارات بالعامية المصرية.', 4),
 ('Rafiq AI', 'Offline voice assistant desktop app for low-power PCs.', 'Voice assistants usually need internet and a strong machine.', 'An Electron app with offline speech recognition (Whisper.cpp), text-to-speech, and interactive idle, listening, thinking and speaking states. Designed for Mini PCs and Raspberry Pi.', '{Electron,JavaScript,Whisper.cpp,TTS}', 'https://github.com/MalakMohamed18/rafiq-ai', 'رفيق AI', 'تطبيق مساعد صوتي يعمل بدون إنترنت على الأجهزة الضعيفة.', 'المساعدات الصوتية غالباً تحتاج إنترنت وجهازاً قوياً.', 'تطبيق Electron بتعرّف على الكلام بدون إنترنت (Whisper.cpp)، وتحويل النص إلى كلام، وحالات تفاعلية للسكون والاستماع والتفكير والرد. مصمم لأجهزة Mini PC وRaspberry Pi.', 5);
