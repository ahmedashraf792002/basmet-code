/* بصمة كود — curriculum data.
   status: "live" = published on YouTube, "soon" = not public yet (link hidden). */
const SITE = {
  channelUrl: "https://www.youtube.com/@ahmedashrafahmed4624",
  facebookUrl: "https://www.facebook.com/profile.php?id=61596985106686",
  introVideo: "videos/intro.mp4",
  introPoster: "videos/intro-poster.jpg",
  introCaption: "بصمة كود | مين إحنا وإيه هدفنا",
  grades: [
    {
      id: "sec1",
      playlistUrl: "https://www.youtube.com/playlist?list=PLQ8IZC4q5GHw",
      kicker: "الصف الأول الثانوي",
      title: "تكنولوجيا المعلومات والاتصالات",
      lede: "المنهج كامل: الوحدة الأولى (ما هي المعلومات؟) والوحدة الثانية (القوانين والحقوق في مجتمع المعلومات)، كل درس بشرحه وحل التدريبات، وبعد كل وحدة امتحان شامل بإجاباته.",
      units: [
        {
          n: "1",
          title: "الوحدة الأولى: ما هي المعلومات؟",
          quiz: "sec1-u1",
          sub: "من البيانات الخام لحد المعرفة — ووسائط المعلومات",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 1 · الدرس 1",
              title: "المعلومات والوسائط",
              duration: "8:59",
              videoId: "oS_AFAbFjMI", status: "live", video: "videos/awla-u1l1.mp4", poster: "videos/awla-u1l1.jpg",
              deck: "decks/sec1-l1.pptx", slides: "slides/sec1-l1", slideCount: 39,
              summary: "أول حلقة في المنهج، وبنبدأ من الأساس: إيه الفرق بين البيانات والمعلومات والمعرفة، وخصائص المعلومات الثلاثة، والمعلومات الأولية والثانوية، وأنواع الوسائط الثلاثة — وبعدها بنحل تدريبات الدرس خطوة بخطوة.",
              topics: ["الفرق بين البيانات والمعلومات والمعرفة","خصائص المعلومات الثلاثة","المعلومات الأولية والثانوية","أنواع الوسائط الثلاثة","حل تدريبات الدرس"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 1 · الدرس 2",
              title: "أخلاقيات المعلومات",
              duration: "8:06",
              videoId: "qsVckkwq9X0", status: "live", video: "videos/awla-u1l2.mp4", poster: "videos/awla-u1l2.jpg",
              deck: "decks/sec1-l2.pptx", slides: "slides/sec1-l2", slideCount: 35,
              summary: "إيه الفرق بين الأخلاق والقانون لما تتعامل مع معلومات؟ وبنشر إيه على الإنترنت وإزاي؟ والحلقة بتركز على العلامة الجغرافية وخطرها، والمعلومات المضللة والشائعات، ومشاكل الموبايل ووسائل التواصل — مع حل تدريبات الدرس.",
              topics: ["أخلاقيات المعلومات والفرق بينها وبين القانون","قواعد النشر على الإنترنت","العلامة الجغرافية وخطرها","المعلومات المضللة والشائعات","مشاكل الموبايل ووسائل التواصل"]
            }
          ],
          exam: {
            n: "★", kind: "exam", tag: "امتحان الوحدة الأولى",
            title: "أسئلة وامتحان الوحدة الأولى",
            duration: "14:14",
            videoId: "0CZ4dOiV4hs", status: "live", video: "videos/awla-u1-exam.mp4", poster: "videos/awla-u1-exam.jpg",
            deck: null,
            summary: "22 سؤالًا على الوحدة الأولى بإجاباتها وأسبابها — مراجعة سريعة قبل الامتحان، وبتشرح ليه الإجابة صح وليه الباقي غلط.",
            topics: ["22 سؤالًا بإجاباتها","شرح سبب الإجابة الصحيحة","مراجعة الوحدة الأولى كاملة"],
            count: "22 سؤالًا"
          }
        },
        {
          n: "2",
          title: "الوحدة الثانية: القوانين والحقوق في مجتمع المعلومات",
          quiz: "sec1-u2",
          sub: "بياناتك الشخصية وحقوق ملكيتك الفكرية — وحمايتها بالقانون",
          lessons: [
            {
              n: "03", kind: "lesson", tag: "الوحدة 2 · الدرس 1",
              title: "البيانات الشخصية",
              duration: "14:18",
              videoId: "OTYoVaIa0fw", status: "live", video: "videos/awla-u2l1.mp4", poster: "videos/awla-u2l1.jpg",
              deck: "decks/sec1-l3.pptx", slides: "slides/sec1-l3", slideCount: 42,
              summary: "يعني إيه بيانات شخصية، والفرق بين البيانات الأساسية وأرقام الهوية والبيانات الحساسة، وقانون حماية البيانات والاستثناءات الخمسة، والخصوصية وحقوق الصورة وحقوق الدعاية، وحماية البيانات جوه الشركات.",
              topics: ["تعريف البيانات الشخصية","الأساسية وأرقام الهوية والحساسة","قانون حماية البيانات والاستثناءات الخمسة","الخصوصية وحقوق الصورة","حماية البيانات في الشركات"]
            },
            {
              n: "04", kind: "lesson", tag: "الوحدة 2 · الدرس 2",
              title: "حقوق الملكية الفكرية",
              duration: "12:51",
              videoId: "M8_KgjozHuw", status: "live", video: "videos/awla-u2l2.mp4", poster: "videos/awla-u2l2.jpg",
              deck: "decks/sec1-l4.pptx", slides: "slides/sec1-l4", slideCount: 36,
              summary: "حقوق الملكية الفكرية من أولها: حقوق الملكية الصناعية وأنواعها الأربعة ومدة كل نوع، وحقوق المؤلف (المعنوية والملكية والمجاورة)، ومبدأ الشكلية ومبدأ عدم التسجيل، وإيه اللي يعتبر انتهاك لحقوق النشر.",
              topics: ["تعريف حقوق الملكية الفكرية","الملكية الصناعية: 4 أنواع ومددها","حقوق المؤلف: معنوية وملكية ومجاورة","مبدأ الشكلية وعدم التسجيل","انتهاك حقوق النشر"]
            },
            {
              n: "05", kind: "lesson", tag: "الوحدة 2 · الدرس 3",
              title: "استخدام المعلومات والكشف عنها",
              videoId: "WzNuwZdCKII", status: "live",
              deck: null,
              summary: "الدرس الثالث من الوحدة الثانية: استخدام المعلومات والكشف عنها.",
              topics: []
            }
          ],
          exam: {
            n: "★", kind: "exam", tag: "امتحان الوحدة الثانية",
            title: "أسئلة وامتحان الوحدة الثانية",
            duration: "17:36",
            videoId: "gAMjaKsPR8c", status: "live", video: "videos/awla-u2-exam.mp4", poster: "videos/awla-u2-exam.jpg",
            deck: null,
            summary: "22 سؤالًا على الوحدة الثانية بإجاباتها وأسبابها، تغطي البيانات الشخصية وحقوق الملكية الفكرية.",
            topics: ["22 سؤالًا بإجاباتها","شرح سبب الإجابة الصحيحة","مراجعة الوحدة الثانية كاملة"],
            count: "22 سؤالًا"
          }
        },
        {
          n: "3",
          title: "الوحدة الثالثة: أمن المعلومات",
          sub: "أمن المعلومات وتهديداته، كلمات المرور والمصادقة، والتشفير والتوقيع الرقمي",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 3 · الدرس 3-1",
              title: "تهديدات وإجراءات مواجهة أمن المعلومات",
              duration: "7:26",
              videoId: "LT30Rw2dkDc", status: "live",
              deck: "decks/sec1-u3-1.pptx", slides: "slides/sec1-u3-1", slideCount: 17,
              summary: "تعريف أمن المعلومات وعناصره الثلاثة (السرية والسلامة والتوافرية)، والتهديدات: الوصول غير المصرح به والاختراق، وأنواع البرمجيات الخبيثة (فيروس، حصان طروادة، دودة، تجسس، فدية)، والجريمة الإلكترونية — مع حل كل أسئلة الدرس: تحدى معلوماتك، جرب بنفسك، وتمرين.",
              topics: ["أمن المعلومات وعناصره الثلاثة","الوصول غير المصرح به والاختراق","البرمجيات الخبيثة","الجريمة الإلكترونية","حل أسئلة الدرس"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 3 · الدرس 3-2",
              title: "كلمات المرور والمصادقة وإجراءات أمن المعلومات",
              duration: "7:50",
              videoId: "-MVGpP5gikA", status: "live",
              deck: "decks/sec1-u3-2.pptx", slides: "slides/sec1-u3-2", slideCount: 19,
              summary: "كلمة المرور وإرشادات إنشائها وكلمة المرور لمرة واحدة، وأنواع المصادقة (المعرفة والبيومترية والحيازة) والفرق بين ثنائية العوامل ومتعددة الخطوات، وإجراءات أمن المعلومات: التحكم في الوصول وجدار الحماية ومواجهة الفيروسات — مع حل كل أسئلة الدرس: تحدى معلوماتك، جرب بنفسك، وتمرين.",
              topics: ["كلمات المرور وإرشاداتها","كلمة المرور لمرة واحدة","أنواع المصادقة","التحكم في الوصول وجدار الحماية","حل أسئلة الدرس"]
            },
            {
              n: "03", kind: "lesson", tag: "الوحدة 3 · الدرس 3-3",
              title: "الاحتيال بالفواتير والحصول غير المصرح به وسياسة أمن المعلومات",
              duration: "6:57",
              videoId: "pb7ijg92fIA", status: "live",
              deck: "decks/sec1-u3-3.pptx", slides: "slides/sec1-u3-3", slideCount: 14,
              summary: "الاحتيال بالفواتير والاحتيال بنقرة واحدة، والحصول غير المصرح به على المعلومات: التصيد والهندسة الاجتماعية (انتحال الشخصية والتجسس المباشر والبحث في المهملات) والتزوير، وسياسة أمن المعلومات ومكوناتها — مع حل كل أسئلة الدرس: تحدى معلوماتك، جرب بنفسك، وتمرين.",
              topics: ["الاحتيال بالفواتير","الاحتيال بنقرة واحدة","التصيد","الهندسة الاجتماعية","التزوير Skimming","سياسة أمن المعلومات"]
            },
            {
              n: "04", kind: "lesson", tag: "الوحدة 3 · الدرس 3-4",
              title: "التشفير وأنواعه",
              duration: "6:24",
              videoId: "k99g9VjRd4k", status: "live",
              deck: "decks/sec1-u3-4.pptx", slides: "slides/sec1-u3-4", slideCount: 14,
              summary: "التشفير وفك التشفير والمفتاح والنص العادي والنص المشفر، والتشفير بالمفتاح المتناظر ومميزاته وعيوبه، والتشفير بالمفتاح العام ومفتاحيه، وطريقة المفتاح المؤقت اللي بتجمع الاتنين — مع حل كل أسئلة الدرس: تحدى معلوماتك وجرب بنفسك وتمرين الرسم بالفراغات العشرة.",
              topics: ["التشفير وفك التشفير","المفتاح المتناظر","المفتاح العام والخاص","طريقة المفتاح المؤقت","حل أسئلة الدرس"]
            },
            {
              n: "05", kind: "lesson", tag: "الوحدة 3 · الدرس 3-5",
              title: "التوقيع الرقمي وSSL/TLS",
              duration: "5:31",
              videoId: "hkLeXmXCACo", status: "live",
              deck: "decks/sec1-u3-5.pptx", slides: "slides/sec1-u3-5", slideCount: 18,
              summary: "دالة التجزئة وقيمة التجزئة، والتوقيع الرقمي وإجراءات المرسل وإجراءات المستلم، وجهة التصديق والشهادة الرقمية، وSSL/TLS وطريقة مفتاح الجلسة — مع حل كل أسئلة الدرس: تحدى معلوماتك وجرب بنفسك وتمرين الرسم بالفراغات الثمانية.",
              topics: ["دالة التجزئة","التوقيع الرقمي","جهة التصديق والشهادة الرقمية","SSL/TLS ومفتاح الجلسة","حل أسئلة الدرس"]
            }
          ]
        }
      ]
    },
    {
      id: "sec2",
      kicker: "الصف الثاني الثانوي",
      title: "البرمجة والذكاء الاصطناعي — نظام البكالوريا",
      lede: "منهج البكالوريا المصرية للصف التاني الثانوي: تكنولوجيا المعلومات والذكاء الاصطناعي، والأمن السيبراني، وتطبيقات الويب، والوسائط وتجربة المستخدم، والبيانات.",
      units: [
        {
          n: "1",
          title: "الفصل الأول: مدخل لتكنولوجيا المعلومات والذكاء الاصطناعي",
          quiz: "sec2-c1",
          sub: "التحول الاجتماعي، وكيف يعمل الـ AI، وتطبيقاته",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الفصل 1 · الدرس 1-1",
              title: "تطور تكنولوجيا المعلومات والتحول الاجتماعي",
              duration: null,
              videoId: null, status: "soon",
              deck: "decks/sec2-l1.pptx", slides: "slides/sec2-l1", slideCount: 36,
              summary: "المراحل الرئيسية لتطور تكنولوجيا المعلومات وأثر كل مرحلة، وقانون مور وليه مش قانون فيزيائي، وخمس تغيرات اجتماعية (تواصل اجتماعي، تجارة إلكترونية، عمل عن بعد، تعلم أونلاين، دفع غير نقدي)، والتقنيات الناشئة زي القيادة الذاتية والواقع المعزز والحوسبة الكمومية.",
              topics: ["مراحل تطور تكنولوجيا المعلومات","قانون مور","5 تغيرات اجتماعية","التقنيات الناشئة","حل تدريبات الدرس"]
            },
            {
              n: "02", kind: "lesson", tag: "الفصل 1 · الدرس 1-2",
              title: "كيف يعمل الذكاء الاصطناعي",
              duration: "12:03",
              videoId: "7ZpGhguorcI", status: "soon", video: "videos/tanya2-lesson-ai.mp4", poster: "videos/tanya2-lesson-ai.jpg",
              deck: "decks/sec2-l2.pptx", slides: "slides/sec2-l2", slideCount: 32,
              summary: "يعني إيه ذكاء اصطناعي، والفرق بين AI وML وDL وGenAI، وإيه اللي بيحصل جوه الشبكة العصبية، وخطر الهلوسة في المذاكرة — مع حل تدريبات وأسئلة على الدرس.",
              topics: ["تعريف الذكاء الاصطناعي","AI وML وDL وGenAI","الشبكة العصبية","الهلوسة وخطرها في المذاكرة","حل تدريبات الدرس"]
            },
            {
              n: "03", kind: "lesson", tag: "الفصل 1 · الدرس 1-3",
              title: "الذكاء الاصطناعي في الحياة اليومية والصناعة",
              duration: null,
              videoId: "1u7OaaKHMJs", status: "live",
              deck: "decks/sec2-l3.pptx", slides: "slides/sec2-l3", slideCount: 38,
              summary: "أربع خدمات بنستخدمها كل يوم (التوصية، المساعد الصوتي، الترجمة الآلية، التعرف على الوجه)، وأربع صناعات (الصحة، الزراعة، التصنيع، اللوجستيات)، وإيه اللي الـ AI بيبرع فيه وإيه اللي محتاج حذر، ومشكلة الصندوق الأسود.",
              topics: ["4 خدمات يومية","4 صناعات","إيه اللي AI بيبرع فيه","مشكلة الصندوق الأسود","حل تدريبات الدرس"]
            },
            {
              n: "04", kind: "lesson", tag: "الفصل 1 · الدرس 1-4",
              title: "القضايا الأخلاقية المتعلقة بالذكاء الاصطناعي",
              duration: null,
              videoId: "F0dGKG8BGVg", status: "live",
              deck: null,
              summary: "الدرس الرابع من الفصل الأول: القضايا الأخلاقية المتعلقة بالذكاء الاصطناعي، شرح كامل من كتاب الوزارة — الحلقة على يوتيوب والعرض هيتضاف قريب.",
              topics: ["القضايا الأخلاقية للذكاء الاصطناعي","حل أسئلة الدرس"]
            }
          ],
          exam: {
            n: "★", kind: "exam", tag: "امتحان الوحدة الأولى",
            title: "مراجعة الوحدة الأولى وأسئلتها",
            duration: "11:34",
            videoId: "CXjpYN12YR4", status: "live",
            deck: null,
            summary: "مراجعة الفصل الأول كله وأسئلته — مراجعة سريعة قبل الامتحان.",
            topics: ["مراجعة الفصل الأول","أسئلة الوحدة بإجاباتها"]
          }
        },
        {
          n: "2",
          title: "الوحدة الثانية: الأمن السيبراني",
          sub: "التشفير والمصادقة، وأمان الشبكات، والاستجابة للحوادث",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 2 · الدرس 2-1",
              title: "تقنيات التشفير والمصادقة",
              duration: null,
              videoId: "u4EH_I_2x4I", status: "live",
              deck: "decks/sec2-u2-1.pptx", slides: "slides/sec2-u2-1", slideCount: 22,
              summary: "مصافحة TLS واتصال HTTPS، والتشفير بالمفتاح العام مقابل التشفير المتماثل، والشهادة الرقمية والتوقيع الرقمي، والمصادقة الثنائية 2FA وعوامل المصادقة — مع حل كل أسئلة الدرس: المثالين المحلولين والتدريبات وتمارين الفقرة وسؤال على نمط الامتحان وحالة بوابة المدرسة والمتجر الصغير.",
              topics: ["HTTPS ومصافحة TLS","التشفير المتماثل والمفتاح العام","الشهادة الرقمية","التوقيع الرقمي","المصادقة الثنائية 2FA","حل أسئلة الدرس"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 2 · الدرس 2-2",
              title: "تصميم أمان الشبكات",
              duration: "19:05",
              videoId: null, status: "soon",
              deck: "decks/sec2-u2-2.pptx", slides: "slides/sec2-u2-2", slideCount: 20,
              summary: "جدار الحماية والـ VPN والمنطقة المعزولة DMZ وضوابط الأجهزة الطرفية، والدفاع في العمق (تكديس الطبقات)، والفرق بين المحيط الأمني التقليدي ونهج انعدام الثقة — مع حل كل أسئلة الدرس: المثال المحلول والتدريبات وسؤال على نمط الامتحان وحالة المستشفى.",
              topics: ["جدار الحماية","VPN","DMZ","ضوابط الأجهزة الطرفية","الدفاع في العمق","المحيط الأمني مقابل انعدام الثقة","حل أسئلة الدرس"]
            },
            {
              n: "03", kind: "lesson", tag: "الوحدة 2 · الدرس 2-3",
              title: "الاستجابة للحوادث وإدارة المخاطر",
              duration: "18:28",
              videoId: null, status: "soon",
              deck: "decks/sec2-u2-3.pptx", slides: "slides/sec2-u2-3", slideCount: 20,
              summary: "المراحل الست للاستجابة للحوادث (تحضير، اكتشاف، احتواء، استئصال، استعادة، دروس مستفادة)، وتعريف الحادث الأمني وأنواعه، وتقييم المخاطر بدرجة التأثير × درجة الاحتمالية ومصفوفة الأولويات — مع حل كل أسئلة الدرس: المثالين المحلولين والتدريبات وأسئلة الاختيار وسؤال على نمط الامتحان وحالة المتجر الإلكتروني.",
              topics: ["مراحل الاستجابة الست","الحادث الأمني","الاحتواء والاستئصال والاستعادة","تقييم المخاطر","درجة التأثير × درجة الاحتمالية","حل أسئلة الدرس"]
            }
          ],
          exam: {
            n: "★", kind: "exam", tag: "امتحان الوحدة الثانية",
            title: "مراجعة وأسئلة الوحدة الثانية",
            duration: "17:19",
            videoId: null, status: "soon",
            deck: "decks/sec2-u2-review.pptx", slides: "slides/sec2-u2-review", slideCount: 16,
            summary: "مراجعة شاملة على الوحدة الثانية (الأمن السيبراني): تذكير سريع بالدروس التلاتة — HTTPS ومصافحة TLS والتشفير والتوقيع والشهادة والمصادقة الثنائية، وجدار الحماية وVPN وDMZ والدفاع في العمق وانعدام الثقة، والمراحل الست للاستجابة وتقييم المخاطر — وبعدها أسئلة بإجاباتها: صح وخطأ، واختيار من متعدد، وأكمل الفراغات، وسؤالين على نمط الامتحان، وأخطاء بتتكرر.",
            topics: ["مراجعة 2-1 و2-2 و2-3","HTTPS وTLS","الدفاع في العمق وانعدام الثقة","المراحل الست وتقييم المخاطر","أسئلة بإجاباتها","سؤالان على نمط الامتحان"]
          }
        },
        {
          n: "3",
          title: "الوحدة الثالثة: تطبيقات الويب",
          sub: "البنية العامة لتطبيقات الويب وطرق الاتصال والواجهة الأمامية",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 3 · الدرس 3-1",
              title: "البنية العامة لتطبيقات الويب",
              duration: "7:04",
              videoId: "3xEuVzL4jzY", status: "live",
              deck: "decks/sec2-3-1.pptx", slides: "slides/sec2-3-1", slideCount: 17,
              summary: "تطبيق الويب وتعريفه، والطبقات الثلاث: الواجهة الأمامية والواجهة الخلفية وقاعدة البيانات، وتدفق الطلب عبر الطبقات الست خطوات، وتوزيع المهام في خدمات مألوفة — مع حل كل أسئلة الدرس: المثال المحلول وتدرب وتمارين وفكر كمهندس.",
              topics: ["تطبيق الويب","الطبقات الثلاث","تدفق الطلب","توزيع المهام في خدمات مألوفة","حل أسئلة الدرس"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 3 · الدرس 3-2",
              title: "طرق اتصال تطبيقات الويب",
              duration: "6:37",
              videoId: "CmqGvAHgSo8", status: "live",
              deck: "decks/sec2-3-2.pptx", slides: "slides/sec2-3-2", slideCount: 19,
              summary: "نموذج العميل والخادم، وHTTP وHTTPS، وطرق الطلب GET وPOST، ورموز الحالة 200 و404 و500، وAPI وJSON — مع حل كل أسئلة الدرس: المثال المحلول وتدرب وتمارين وفكر كمهندس وقراءة بيانات JSON.",
              topics: ["العميل والخادم","HTTP وHTTPS","GET وPOST","رموز الحالة","API وJSON","حل أسئلة الدرس"]
            },
            {
              n: "03", kind: "lesson", tag: "الوحدة 3 · الدرس 3-3",
              title: "أساسيات تقنية الواجهة الأمامية",
              duration: "6:24",
              videoId: "aXhNAUAj9Xc", status: "live",
              deck: "decks/sec2-3-3.pptx", slides: "slides/sec2-3-3", slideCount: 17,
              summary: "أدوار HTML وCSS وJavaScript، وHTML الدلالية وفوائدها، والتصميم المتجاوب ونهج الأولوية للجوال، وأطر العمل React وVue وNext.js — مع حل كل أسئلة الدرس: المثال المحلول وتدرب وتمارين وفكر كمهندس.",
              topics: ["HTML وCSS وJavaScript","HTML الدلالية","التصميم المتجاوب","أطر العمل","حل أسئلة الدرس"]
            }
          ],
          exam: {
            n: "★", kind: "exam", tag: "امتحان الوحدة الثالثة",
            title: "مراجعة الوحدة الثالثة وأسئلتها",
            duration: "7:46",
            videoId: "zslbrBNvFAo", status: "live",
            deck: "decks/sec2-u3-review.pptx", slides: "slides/sec2-u3-review", slideCount: 18,
            summary: "مراجعة شاملة على الوحدة الثالثة (تطبيقات الويب): الطبقات الثلاث وتدفق الطلب، والعميل والخادم وHTTP وHTTPS وGET وPOST ورموز الحالة وAPI وJSON، وHTML وCSS وJavaScript والدلالية والتجاوب وأطر العمل — مع كل أسئلة الدروس بإجاباتها وثلاثة أسئلة على نمط الامتحان.",
            topics: ["مراجعة 3-1 و3-2 و3-3","أسئلة الدروس بإجاباتها","أسئلة على نمط الامتحان"]
          }
        },
        {
          n: "4",
          title: "الوحدة الرابعة",
          sub: "أنواع الوسائط، وتجربة المستخدم، وتقييم المواقع وتحسينها",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 4 · الدرس 4-1",
              title: "أنواع الوسائط وخصائصها",
              duration: "5:27",
              videoId: null, status: "soon",
              deck: "decks/sec2-4-1.pptx", slides: "slides/sec2-4-1", slideCount: 16,
              summary: "مقارنة الوسائط: التلفزيون والراديو والصحيفة والموقع ووسائل التواصل، ونقاط قوة الموقع الإلكتروني وقيوده، واختيار الوسيلة حسب الغرض والجمهور والجمع بين الوسائط — مع حل كل أسئلة الدرس: المثال المحلول وتدرب وتمارين وفكر كمهندس.",
              topics: ["مقارنة الوسائط","نقاط قوة الموقع وقيوده","اختيار الوسيلة","الجمع بين الوسائط","حل أسئلة الدرس"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 4 · الدرس 4-2",
              title: "تصميم المعلومات وتجربة المستخدم",
              duration: "6:39",
              videoId: null, status: "soon",
              deck: "decks/sec2-4-2.pptx", slides: "slides/sec2-4-2", slideCount: 19,
              summary: "شخصية المستخدم والمخطط الهيكلي، ومبادئ التصميم الأربعة CRAP (التباين والتكرار والمحاذاة والتقارب)، والتصميم المتمحور حول المستخدم UCD، وقابلية الاستخدام وإمكانية الوصول — مع حل كل أسئلة الدرس: المثال المحلول وتدرب وتمارين وفكر كمهندس.",
              topics: ["شخصية المستخدم","المخطط الهيكلي","مبادئ CRAP","التصميم المتمحور حول المستخدم","حل أسئلة الدرس"]
            },
            {
              n: "03", kind: "lesson", tag: "الوحدة 4 · الدرس 4-3",
              title: "طرق تقييم المواقع الإلكترونية",
              duration: "5:20",
              videoId: null, status: "soon",
              deck: "decks/sec2-4-3.pptx", slides: "slides/sec2-4-3", slideCount: 14,
              summary: "التقييم النوعي والتقييم الكمي، ومؤشرات تحليلات الويب PV ومعدل الارتداد وCVR، والتقييم الإرشادي وقواعده (الاتساق ومنع الأخطاء ووضوح حالة النظام)، والجمع بين الأرقام وآراء المستخدمين — مع حل كل أسئلة الدرس.",
              topics: ["التقييم النوعي والكمي","PV ومعدل الارتداد وCVR","التقييم الإرشادي","الجمع بين الأدلة","حل أسئلة الدرس"]
            },
            {
              n: "04", kind: "lesson", tag: "الوحدة 4 · الدرس 4-4",
              title: "عملية التحسين التكراري للمواقع الإلكترونية",
              duration: "11:42",
              videoId: "tNgxrHAlvRU", status: "live",
              deck: "decks/sec2-4-4.pptx", slides: "slides/sec2-4-4", slideCount: 10,
              summary: "الدرس الرابع من الوحدة الرابعة: عملية التحسين التكراري للمواقع الإلكترونية.",
              topics: ["التحسين التكراري"]
            }
          ],
          exam: {
            n: "★", kind: "exam", tag: "امتحان الوحدة الرابعة",
            title: "مراجعة الوحدة الرابعة وأسئلتها",
            duration: "5:57",
            videoId: null, status: "soon",
            deck: "decks/sec2-u4-review.pptx", slides: "slides/sec2-u4-review", slideCount: 15,
            summary: "مراجعة شاملة على الوحدة الرابعة: أنواع الوسائط ونقاط قوة الموقع وقيوده، وتصميم المعلومات وتجربة المستخدم (شخصية المستخدم والمخطط الهيكلي وCRAP وUCD)، وطرق التقييم النوعي والكمي ومؤشرات PV ومعدل الارتداد وCVR والتقييم الإرشادي، والتحسين التكراري — مع أسئلة كل درس بإجاباتها وثلاثة أسئلة على نمط الامتحان.",
            topics: ["مراجعة 4-1 و4-2 و4-3 و4-4","أسئلة الدروس بإجاباتها","أسئلة على نمط الامتحان"]
          }
        },
        {
          n: "5",
          title: "الوحدة الخامسة",
          sub: "جمع البيانات وتنظيفها وتحويلها",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 5 · الدرس 5-1",
              title: "طرق جمع البيانات",
              duration: "12:20",
              videoId: "V5YTtN6_jEw", status: "live",
              deck: "decks/sec2-5-1.pptx", slides: "slides/sec2-5-1", slideCount: 11,
              summary: "الدرس الأول من الوحدة الخامسة: طرق جمع البيانات.",
              topics: ["جمع البيانات"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 5 · الدرس 5-2",
              title: "تنظيف البيانات وتحويلها",
              duration: "14:44",
              videoId: "dr5EEQ-OGp8", status: "live",
              deck: "decks/sec2-5-2.pptx", slides: "slides/sec2-5-2", slideCount: 13,
              summary: "الدرس التاني من الوحدة الخامسة: تنظيف البيانات وتحويلها.",
              topics: ["تنظيف البيانات","تحويل البيانات"]
            }
          ]
        }
      ]
    },
    {
      id: "prep3",
      kicker: "الصف الثالث الإعدادي",
      title: "الكمبيوتر وتكنولوجيا المعلومات — الترم الأول",
      lede: "الوحدة الأولى (الذكاء الاصطناعي ولغات البرمجة) من كتاب الوزارة 2026/2027: كل درس بشرحه وأمثلته بالكود، وحل أسئلة الدرس كلها صح وخطأ واختياري.",
      units: [
        {
          n: "1",
          title: "الوحدة الأولى: الذكاء الاصطناعي ولغات البرمجة",
          sub: "التفكير الحاسوبي وحل المشكلات، وخوارزميات الذكاء الاصطناعي",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 1 · الدرس 1",
              title: "التفكير الحاسوبي وحل المشكلات",
              duration: "9:13",
              videoId: "4cSUzzlxSv4", status: "live",
              deck: "decks/prep3-1-1.pptx", slides: "slides/prep3-1-1", slideCount: 26,
              summary: "يعني إيه تفكير حاسوبي وخطواته الأربع (تحليل المشكلة، التعرف على الأنماط، التجريد، تصميم الخوارزمية)، وخطوات حل أي مشكلة الخمس، وخمس أمثلة من الكتاب بالكود خطوة بخطوة، وفي الآخر حل أسئلة الدرس كلها: 19 صح وخطأ و11 اختياري.",
              topics: ["التفكير الحاسوبي وخطواته الأربع","خطوات حل المشكلة الخمس","5 أمثلة بالكود","حل أسئلة الدرس كلها"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 1 · الدرس 2",
              title: "خوارزميات الذكاء الاصطناعي",
              duration: "14:57",
              videoId: "OC1izQAUYWk", status: "live",
              deck: "decks/prep3-1-2.pptx", slides: "slides/prep3-1-2", slideCount: 27,
              summary: "يعني إيه خوارزمية وخريطة التدفق وأشكالها، والأنواع الخمسة (تسلسلية وشرطية وتكرارية وبحث وترتيب) بالكود، وخوارزميات الذكاء الاصطناعي: تعلم الآلة والتعلم العميق والفرق بينها وبين التقليدية — وحل أسئلة الدرس كلها: 19 صح وخطأ و20 اختياري.",
              topics: ["الخوارزمية وخريطة التدفق","5 أنواع بالكود","تعلم الآلة والتعلم العميق","حل أسئلة الدرس كلها"]
            },
            {
              n: "03", kind: "lesson", tag: "الوحدة 1 · الدرس 3",
              title: "السلاسل النصية والقوائم",
              duration: "6:02",
              videoId: "rxGvDUssA9c", status: "live",
              deck: "decks/prep3-3.pptx", slides: "slides/prep3-3", slideCount: 24,
              summary: "السلسلة النصية Strings والقوائم Lists في Python: تعريف النص وعلامات التنصيص، والطول بـ len، والوصول للحروف بالفهرس (العد من صفر) والأرقام السالبة، والتكرار على النص، والبحث بـ in، وتحويل حالة الحروف، والقوائم ووصولها وإضافة وحذف عناصر والتكرار عليها والتحويل بـ list، والفرق بين النص والقائمة، وتطبيق فحص قوة كلمة المرور — وحل أسئلة الدرس كلها صح وخطأ واختيار من متعدد وسؤال على نمط الامتحان.",
              topics: ["السلسلة النصية و len والفهرس","القوائم وعملياتها","الفرق بين النص والقائمة","تطبيق فحص كلمة المرور","حل أسئلة الدرس كلها"]
            },
            {
              n: "04", kind: "lesson", tag: "الوحدة 1 · الدرس 4",
              title: "الدوال ذات المعاملات",
              duration: "4:41",
              videoId: "kiLKs04SESY", status: "live",
              deck: "decks/prep3-4.pptx", slides: "slides/prep3-4", slideCount: 19,
              summary: "الدوال في Python: ليه بنستخدمها، وتعريفها بالكلمة def، والمعاملات Parameters، ومثال مساحة الدائرة، والفرق بين print و return، والمتغير المحلي اللي مبيتشافش من بره الدالة — وحل أسئلة الدرس كلها صح وخطأ واختيار من متعدد وسؤال على نمط الامتحان.",
              topics: ["تعريف الدالة بـ def","المعاملات Parameters","print مقابل return","المتغير المحلي","حل أسئلة الدرس كلها"]
            },
            {
              n: "05", kind: "lesson", tag: "الوحدة 1 · الدرس 5",
              title: "معالجة أخطاء مدخلات المستخدم",
              duration: "3:38",
              videoId: "H1crQcF-a_0", status: "live",
              deck: "decks/prep3-5.pptx", slides: "slides/prep3-5", slideCount: 17,
              summary: "حماية البرنامج من مدخلات المستخدم الغلط: خطأ ValueError لما تدخل نص بدل رقم، و ZeroDivisionError عند القسمة على صفر، والحل بـ try و except، و except متعددة لتحديد نوع الخطأ، وإعادة المحاولة بـ while True، ومعالجة الأخطاء جوه الدوال — وحل أسئلة الدرس كلها.",
              topics: ["ValueError و ZeroDivisionError","try و except","except متعددة","إعادة المحاولة بـ while","حل أسئلة الدرس كلها"]
            },
            {
              n: "06", kind: "lesson", tag: "الوحدة 1 · مراجعة",
              title: "مراجعة الوحدة الأولى",
              duration: "5:14",
              videoId: "dPMGJvIVp8M", status: "live",
              deck: "decks/prep3-review.pptx", slides: "slides/prep3-review", slideCount: 17,
              summary: "مراجعة الوحدة الأولى كلها في حلقة واحدة: خريطة الدروس الخمسة، وأهم أفكار كل درس (التفكير الحاسوبي، الخوارزميات وأنواعها، السلاسل والقوائم، الدوال و return، try و except)، مع أسئلة صح وخطأ واختيار من متعدد محلولة وسؤال شامل على نمط الامتحان.",
              topics: ["خريطة الوحدة","أهم أفكار الدروس الخمسة","أسئلة صح وخطأ واختيار من متعدد","سؤال شامل على نمط الامتحان"]
            }
          ]
        },
        {
          n: "2",
          title: "الوحدة الثانية: الذكاء الاصطناعي والأمن السيبراني",
          sub: "التنبؤ بنموذج ذكاء اصطناعي، وحقوق الملكية الفكرية، والوعي السيبراني، والتزييف العميق",
          lessons: [
            {
              n: "01", kind: "lesson", tag: "الوحدة 2 · الدرس 1",
              title: "التنبؤ باستخدام نموذج الذكاء الاصطناعي",
              duration: "11:46",
              videoId: "ISiZ3eY5NxQ", status: "live",
              deck: "decks/prep3-u2-1.pptx", slides: "slides/prep3-u2-1", slideCount: 22,
              summary: "الفرق بين البرمجة التقليدية ونموذج الذكاء الاصطناعي، ومعنى التنبؤ (بيانات سابقة + نمط)، والنموذج الخطي y = w×x + b وشرح الوزن والانحياز، وكود بايثون صغير بيتنبأ بدرجة الطالب — وحل أسئلة الدرس كلها: 20 صح وخطأ و20 اختياري وسؤال على نمط الامتحان.",
              topics: ["البرمجة التقليدية مقابل النموذج","معنى التنبؤ والنمط","النموذج الخطي w و b","كود predict_grade","حل أسئلة الدرس كلها"]
            },
            {
              n: "02", kind: "lesson", tag: "الوحدة 2 · الدرس 2",
              title: "الذكاء الاصطناعي وحقوق الملكية الفكرية",
              duration: "7:37",
              videoId: "MzcWzThWzP0", status: "live",
              deck: "decks/prep3-u2-2.pptx", slides: "slides/prep3-u2-2", slideCount: 16,
              summary: "حماية بياناتك مع تطبيقات الذكاء الاصطناعي: المعلومات الشخصية (PII)، والصور وكلمات المرور، وشروط الاستخدام (العمر وحقوق الملكية وحق الحذف)، وقاعدة المصادر الثلاثة للتحقق، والتوثيق وتجنب الانتحال — وحل أسئلة الدرس العشرة.",
              topics: ["المعلومات الشخصية PII","شروط الاستخدام TOS","قاعدة المصادر الثلاثة","التوثيق وتجنب الانتحال","حل أسئلة الدرس"]
            },
            {
              n: "03", kind: "lesson", tag: "الوحدة 2 · الدرس 3",
              title: "الوعي السيبراني والألعاب الإلكترونية الخطرة",
              duration: "8:41",
              videoId: "BbAgeJRkMvw", status: "live",
              deck: "decks/prep3-u2-3.pptx", slides: "slides/prep3-u2-3", slideCount: 20,
              summary: "الألعاب الإلكترونية: تعريفها وخصائصها وأنواعها (تعليمية واستراتيجية وجماعية ومحاكاة وترفيهية) وفوايدها، وأضرارها (العنف، والحيل النفسية Dark Patterns، والدفع مقابل الفوز، وصناديق الغنائم Loot Boxes، والعزلة)، والإجراءات العالمية للحد منها، والوعي السيبراني للأسرة (اتفاق الوقت، Family Link و Screen Time، مشاركة اللعب، التوعية) — وحل أسئلة الدرس العشرة.",
              topics: ["تعريف الألعاب وخصائصها","الأنواع والفوايد","الأضرار والحيل النفسية","Loot Boxes و Pay to Win","الإجراءات العالمية","الوعي السيبراني للأسرة","حل أسئلة الدرس"]
            },
            {
              n: "04", kind: "lesson", tag: "الوحدة 2 · الدرس 4",
              title: "الذكاء الاصطناعي والتزييف العميق (Deepfake)",
              duration: "8:11",
              videoId: "Oo9pF8i8mP8", status: "live",
              deck: "decks/prep3-u2-4.pptx", slides: "slides/prep3-u2-4", slideCount: 23,
              summary: "التزييف العميق: تعريفه، وتقنية الشبكات التوليدية التنافسية GANs (المولد والمميز والتنافس بينهما)، وعلامات كشف الفيديو المزيف (الرمش والإضاءة وتطابق الصوت مع الشفاه والتشوهات والخلفية)، وأدوات الكشف الخمسة، ومخاطره (أخبار كاذبة وتشويه سمعة واحتيال إلكتروني)، وكيف نحمي أنفسنا — وحل كل أسئلة الدرس: ١٨ صح وخطأ و١٩ اختياري.",
              topics: ["تعريف Deepfake","GANs: المولد والمميز","علامات الكشف","أدوات كشف التزييف","المخاطر والحماية","حل كل أسئلة الدرس"]
            }
          ]
        }
      ]
    },
    {
      id: "ai-courses",
      kicker: "كورسات الذكاء الاصطناعي",
      title: "شرح الكتب والكورسات المرجعية بالعربي",
      lede: "أول كورس عربي كامل في الـ LLMs: شرح فصل بفصل وصفحة بصفحة من كتابين مرجعيين (Build a Large Language Model من الداخل، وLLM Engineer's Handbook)، بالإضافة لشرح كورس Agentic AI المرجعي — وكل جزء معاه عرض تقديمي كامل تقدر تتفرج عليه أو تنزله.",
      units: [
        {
          n: "1",
          title: "الفصل الأول: مدخل إلى الـ LLMs",
          sub: "فهم النماذج اللغوية الكبيرة وتجهيز بيئة العمل — من الكتابين",
          lessons: [
            { n: "01", kind: "lesson", tag: "الفصل 1 · الجزء 1", title: "Introduction to LLMs (Part 1)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch1-a.pptx", slides: "slides/llms-ch1-a", slideCount: 41, summary: "الجزء الأول من الفصل الأول: مدخل للنماذج اللغوية الكبيرة واستخداماتها ومراحل بنائها — شرح عربي كامل بأسلوب حواري، والعرض بالإنجليزية زي الفيديو.", topics: ["What is an LLM","Use cases","Building stages"] },
            { n: "02", kind: "lesson", tag: "الفصل 1 · الجزء 2", title: "Introduction to LLMs (Part 2)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch1-b.pptx", slides: "slides/llms-ch1-b", slideCount: 20, summary: "تكملة الفصل الأول: باقي مفاهيم المدخل خطوة بخطوة.", topics: ["LLM basics","Pretraining","Fine-tuning"] },
            { n: "03", kind: "lesson", tag: "الفصل 1 · الجزء 3", title: "Introduction to LLMs (Handbook part)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch1-c.pptx", slides: "slides/llms-ch1-c", slideCount: 33, summary: "الفصل الأول من كتاب LLM Engineer's Handbook: مقدمة المشروع والمفاهيم الأساسية.", topics: ["LLM Twin project","Foundations","Setup"] }
          ]
        },
        {
          n: "2",
          title: "الفصل الثاني: البيانات والنصوص",
          sub: "معالجة النصوص والـ tokenization وتجهيز البيئة والأدوات",
          lessons: [
            { n: "01", kind: "lesson", tag: "الفصل 2 · الجزء 1", title: "Working with Text Data (Part 1)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch2-a.pptx", slides: "slides/llms-ch2-a", slideCount: 41, summary: "Embeddings وتقطيع النص والـ token IDs والرموز الخاصة وBPE بـ tiktoken — بالكود.", topics: ["Embeddings","Tokenizing","BPE / tiktoken"] },
            { n: "02", kind: "lesson", tag: "الفصل 2 · الجزء 2", title: "Working with Text Data (Part 2)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch2-b.pptx", slides: "slides/llms-ch2-b", slideCount: 37, summary: "النافذة المنزلقة وGPTDatasetV1 وcreate_dataloader_v1 والـ positional embeddings — بالكود.", topics: ["Sliding window","DataLoader","Positional embeddings"] },
            { n: "03", kind: "lesson", tag: "الفصل 2 · الجزء 3", title: "Tooling & Setup (Handbook part)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch2-c.pptx", slides: "slides/llms-ch2-c", slideCount: 45, summary: "pyenv وPoetry وZenML وComet وOpik وMongoDB وQdrant وAWS — تجهيز بيئة المشروع كاملة.", topics: ["pyenv / Poetry","ZenML","AWS setup"] }
          ]
        },
        {
          n: "3",
          title: "الفصل الثالث: الانتباه وهندسة البيانات",
          sub: "برمجة آليات الـ attention من الصفر + خط أنابيب جمع البيانات",
          lessons: [
            { n: "01", kind: "lesson", tag: "الفصل 3 · الجزء 1", title: "Coding Attention Mechanisms (Part 1)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch3-a.pptx", slides: "slides/llms-ch3-a", slideCount: 39, summary: "مشكلة التسلسلات الطويلة وفكرة الـ attention والـ self-attention المبسط والقابل للتدريب — بالكود.", topics: ["Self-attention","Trainable weights","Scaled dot-product"] },
            { n: "02", kind: "lesson", tag: "الفصل 3 · الجزء 2", title: "Coding Attention Mechanisms (Part 2)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch3-b.pptx", slides: "slides/llms-ch3-b", slideCount: 36, summary: "الـ causal attention والـ dropout والـ multi-head attention بالتنفيذ الكفء — بالكود.", topics: ["Causal mask","Dropout","Multi-head attention"] },
            { n: "03", kind: "lesson", tag: "الفصل 3 · الجزء 3", title: "Data Engineering (Handbook part)", duration: null, videoId: null, status: "soon", deck: "decks/llms-ch3-c.pptx", slides: "slides/llms-ch3-c", slideCount: 43, summary: "خط الـ ETL: الزواحف والـ dispatcher وMongoDB والـ ODM وتشغيل الـ pipeline.", topics: ["ETL pipeline","Crawlers","MongoDB ODM"] }
          ]
        },
        {
          n: "4",
          title: "كورس Agentic AI المرجعي",
          sub: "شرح أول ساعتين من الكورس المرجعي (LangChain v1) بالعربي",
          lessons: [
            { n: "01", kind: "lesson", tag: "الكورس المرجعي · الساعة 1", title: "Agentic AI Course — Hour 1", duration: null, videoId: null, status: "soon", deck: "decks/krish-1.pptx", slides: "slides/krish-1", slideCount: 108, summary: "أول ساعة: تجهيز البيئة وأول agent وتكامل النماذج والـ streaming والـ batch وأول tool.", topics: ["LangChain v1 setup","First agent","Streaming & batch"] },
            { n: "02", kind: "lesson", tag: "الكورس المرجعي · الساعة 2", title: "Agentic AI Course — Hour 2", duration: null, videoId: null, status: "soon", deck: "decks/krish-2.pptx", slides: "slides/krish-2", slideCount: 54, summary: "تاني ساعة: ربط الـ tools وأنواع الـ messages والـ structured output بثلاث طرق والـ middleware.", topics: ["Tool binding","Message types","Structured output","Middleware"] }
          ]
        }
      ]
    }
  ],
  offers: [
    { art: "lessons", title: "شرح منهج الثانوي", desc: "حلقات مصورة لأولى وتانية ثانوي، مع عرض تقديمي لكل درس وامتحان شامل بعد كل وحدة، واختبارات تدريبية تقيّم نفسك بيها.", link: "#sec1", cta: "افتح المنهج" },
    { art: "ai", title: "كورسات الذكاء الاصطناعي", desc: "LLM وAI Agents وRAG وFine-tuning بالعربي: شرح نظري وتطبيق عملي.", link: "#courses", cta: "شوف الكورسات" },
    { art: "freelance", title: "فريلانس ومشاريع عملية", desc: "إزاي تحوّل مهارات البرمجة والذكاء الاصطناعي لشغل حقيقي: أفكار مشاريع وخطوات تنفيذ.", link: "#about", cta: "اعرف أكتر" },
    { art: "chat", title: "مساعد ذكي ومراجعة", desc: "اسأل المساعد عن أي نقطة في الدروس، وراجع بالاختبارات التدريبية قبل الامتحان.", link: "#top", cta: "جرّب المساعد", chat: true }
  ],
  courses: [
    {
      title: "كورس LLM بالعربي — الجزء 1",
      desc: "LangChain والـ Prompting والـ Structured Output: من أول سطر كود لحد أول تطبيق شغال بالـ LLM.",
      duration: null,
      videoId: "TjPFxu8vb4A", status: "live",
      tag: "كورس"
    },
    {
      title: "كورس LangChain — الفصول 1–3",
      desc: "شرح المنهج فصلاً بفصل: النظري والعملي في فيديو منفصل لكل جزء.",
      duration: null,
      videoId: null, status: "soon",
      tag: "كورس"
    },
    {
      title: "AI Agents والتطبيقات",
      desc: "بناء وكلاء ذكاء اصطناعي بيشتغلوا مع بعض، من الأساسيات لتطبيق كامل.",
      duration: null,
      videoId: null, status: "soon",
      tag: "كورس"
    },
    {
      title: "RAG وFine-tuning عملي",
      desc: "توصيل الـ LLM بمصادرك الخاصة، وتدريب الموديل على بياناتك.",
      duration: null,
      videoId: null, status: "soon",
      tag: "كورس"
    }
  ]
};
