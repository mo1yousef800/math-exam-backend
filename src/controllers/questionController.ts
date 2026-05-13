import { Request, Response } from 'express';
import pdfParse from 'pdf-parse';

export const extractQuestions = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'لم يتم رفع أي ملف' });
    }

    const dataBuffer = req.file.buffer;
    const data = await pdfParse(dataBuffer);
    const text = data.text;

    // خوارزمية مبسطة لاستخراج الأسئلة
    // نبحث عن الأنماط الشائعة مثل (احسب، أوجد، أكمل، اختر)
    const keywords = ['احسب', 'أوجد', 'أكمل', 'اختر', 'حل', 'بين'];
    const lines = text.split('\n').filter(line => line.trim() !== '');
    
    const extractedQuestions = [];
    let currentQuestion = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const hasKeyword = keywords.some(keyword => line.includes(keyword));
      
      // إذا وجدنا كلمة مفتاحية، أو كان السطر يبدأ برقم متبوع بنقطة أو شرطة مثل 1. أو 1-
      if (hasKeyword || /^\d+[\.-]/.test(line)) {
        if (currentQuestion) {
          extractedQuestions.push(formatQuestion(currentQuestion));
        }
        currentQuestion = line;
      } else {
        if (currentQuestion) {
          currentQuestion += ' ' + line;
        }
      }
    }

    // إضافة السؤال الأخير
    if (currentQuestion) {
      extractedQuestions.push(formatQuestion(currentQuestion));
    }

    res.status(200).json({
      message: 'تم استخراج الأسئلة بنجاح',
      totalPages: data.numpages,
      questions: extractedQuestions
    });

  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    res.status(500).json({ error: 'حدث خطأ أثناء معالجة الملف' });
  }
};

// دالة مساعدة لتنسيق السؤال وتحديد صعوبته مبدئياً
const formatQuestion = (text: string) => {
  let difficulty = 'medium';
  if (text.length < 30) difficulty = 'weak';
  else if (text.length > 100 || text.includes('مسألة') || text.includes('برهن')) difficulty = 'advanced';

  return {
    id: Math.random().toString(36).substring(7),
    text: text.trim(),
    difficulty,
    type: text.includes('اختر') ? 'multiple_choice' : text.includes('أكمل') ? 'complete' : 'essay'
  };
};
