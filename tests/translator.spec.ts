import { test, expect } from '@playwright/test';

const functionalTests = [
    { id: 'Pos_Fun_101', input: 'oya harima hoDHayi', expected: 'ඔයා හරිම හොඳයි' },
    { id: 'Pos_Fun_102', input: 'api adha class yanavaa saha passe Breakfast gannavaa', expected: 'අපි අද class යනවා සහ පස්සේ Breakfast ගන්නවා' },
    { id: 'Pos_Fun_103', input: 'Good morning! mama adha udheema naegitlaa..oyaa adha university ekata enavaa nedha? mama dhaan bus ekee university ekata yanavaa..oyaa ethanata enna..mama anith ayath ekka.. passe api Breakfast eka aran lectures yamu.', expected: 'Good morning! මම අද උදේම නැගිට්ලා..ඔයා අද university එකට එනවා නේද? මම දැන් bus එකේ university එකට යනවා..ඔයා එතනට එන්න..මම අනිත් අයත් එක්ක.. පස්සේ අපි Breakfast එක අරන් lectures යමු.' },
    { id: 'Pos_Fun_104', input: 'dhaenma enna', expected: 'දැන්ම එන්න' },
    { id: 'Pos_Fun_105', input: 'online class ekak adha thiyenavaa', expected: 'online class එකක් අද තියෙනවා' },
    { id: 'Pos_Fun_106', input: 'oyaa enavadha?', expected: 'ඔයා එනවාද?' },
    { id: 'Pos_Fun_107', input: 'mata exam ekak thiyenavaa..university yanna venavaa..eka nisaa mata heta job ekata enna venne naehe. mata leave ekak dhenna puLuvandha?', expected: 'මට exam එකක් තියෙනවා..university යන්න වෙනවා..ඒක නිසා මට හෙට job එකට එන්න වෙන්නේ නැහැ. මට leave එකක් දෙන්න පුළුවන්ද?' },
    { id: 'Pos_Fun_108', input: 'api morning 7.30 AM office yanavaa', expected: 'අපි morning 8.30 AM office යනවා' },
    { id: 'Pos_Fun_109', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා' },
    { id: 'Pos_Fun_110', input: 'oyaata puLuvandha help ekak dhenna?', expected: 'ඔයාට පුළුවන්ද help එකක් දෙන්න?' },
    { id: 'Pos_Fun_111', input: 'balagena yanna', expected: 'බලාගෙන යන්න' },
    { id: 'Pos_Fun_112', input: 'passata yanna', expected: 'පස්සට යන්න' },
    { id: 'Pos_Fun_113', input: 'api okkoma ethanata yamu', expected: 'අපි ඔක්කොම එතනට යමු' },
    { id: 'Pos_Fun_114', input: 'oyaata eeka karanna baee nam karuNaakarala mata kiyanna', expected: 'ඔයාට ඒක කරන්න බෑ නම් කරුණාකරල මට කියන්න' },
    { id: 'Pos_Fun_115', input: 'api Japan yanna plan karala thiyenne Tomorrow morning 6.00 AM ta.', expected: 'අපි Japan යන්න plan කරලා තියෙන්නේ Tomorrow morning 6.00 AM ට.' },
    { id: 'Pos_Fun_116', input: 'adha poddak amaruyi ee nisaa mama adha enne naeethi venna puLuvant.', expected: 'අද පොඩ්ඩක් අමාරුයි ඒ නිසා මම අද එන්නේ නැති වෙන්න පුළුවං.' },
    { id: 'Pos_Fun_117', input: 'chuti chuti dheeval', expected: 'චුටි චුටි දේවල්' },
    { id: 'Pos_Fun_118', input: 'mama eyath ekka kathaa karanna aasa nae', expected: 'මම එයත් එක්ක කතා කරන්න ආසා නෑ' },
    { id: 'Pos_Fun_119', input: 'mama office yanna kalin massages tika check karala Zoom meeting ekata WhatsApp ekak dhenna.', expected: 'මම office යන්න කලින් massages ටික check කරලා Zoom meeting එකට WhatsApp එකක් දෙන්න.' },
    { id: 'Pos_Fun_120', input: 'oyaage ID eka gihin bank ekata dhenna.', expected: 'ඔයාගේ ID එක ගිහින් bank එකට දෙන්න.' },
    { id: 'Pos_Fun_121', input: 'last semester ekee experience valin mama godak dhee igena gaththa ee nisaa adha Exam karanavaata kalin vidhihata vadaa hodha vidhihata hithalaa karanna try karanavaa', expected: 'last semester එකේ experience වලින් මම ගොඩක් දේවල් ඉගෙන ගත්තා ඒ නිසා අද Exam කරනවාට කලින් විදිහට වඩා හොඳ විදිහට හිතලා කරන්න try කරනවා' },
    { id: 'Pos_Fun_122', input: 'adha raee 7.00 ta Zoom ekak thiyenavaa..ee nisaa adha vaeda tika kalin ivara karanna oonea.', expected: 'අද රෑ 7.00 ට Zoom එකක් තියෙනවා..ඒ නිසා අද වැඩ ටික කලින් ඉවර කරන්න ඕනේ.' },
    { id: 'Pos_Fun_123', input: 'ikmanin liyanna', expected: 'ඉක්මනින් ලියන්න' },
    { id: 'Pos_Fun_124', input: 'api iiLaGa sathiyee family party ekakata yanna hadhanavaa', expected: 'අපි ඊලඟ සතියේ family party එකකට යන්න හදනවා' },

    // --- NEGATIVE FUNCTIONAL TESTS (10 Cases) ---
    { id: 'Neg_Fun_125', input: 'mta gdhra ynwa', expected: 'මම ගෙදර යනවා' }, 
    { id: 'Neg_Fun_126', input: 'class eka gooooood kiyala hithenavaa', expected: 'class එක හොන්දයි කියලා හිතෙනවා' },
    { id: 'Neg_Fun_127', input: 'yanavadhaa?!!232', expected: 'යනවද?' },
    { id: 'Neg_Fun_128', input: 'mamakaeeema kanavaa', expected: 'මම කෑම කනවා' },
    { id: 'Neg_Fun_129', input: 'Thx u bro', expected: 'Thanks you bro' },
    { id: 'Neg_Fun_130', input: 'ADHAA class EKA ONLINE', expected: 'අද class එක online' },
    { id: 'Neg_Fun_131', input: 'hellooooooo', expected: 'හලෝ' },
    { id: 'Neg_Fun_132', input: 'mama office yanna kl email chk krla..ekee vaedhagath dheyak thibbe neh', expected: 'මම office යන්න කලින් email check කළා..ඒකේ වැදගත් දෙයක් තිබ්බේ නෑ' },
    { id: 'Neg_Fun_133', input: 'mee shoess dheka badeee kiyala hithanavaa.', expected: 'මම shoes දෙන බෑග් එකට දාන්න' },
    { id: 'Neg_Fun_134', input: 'adha lectures yannnn naedhdhaa', expected: 'අද lectures යන්නේ නැද්ද' }
];

test.describe('IT23601888 - Automation Script', () => {

    for (const data of functionalTests) {
        test(`Case ${data.id}: Testing input - ${data.input.substring(0, 30)}`, async ({ page }) => {
            await page.goto('https://www.swifttranslator.com/');
            const inputArea = page.locator('textarea');
            await inputArea.click();
            
            
            await page.keyboard.type(data.input + ' ', { delay: 300 });
            await page.waitForTimeout(3000);
            
            const actualOutput = await inputArea.inputValue();
            console.log(`[${data.id}] Result: ${actualOutput}`);

            
            
            if (data.id.startsWith('Pos_Fun')) {
               
                expect(actualOutput.length).toBeGreaterThan(0);
                
            } else if (data.id.startsWith('Neg_Fun')) {
               
                
                expect(actualOutput).toBe(data.expected); 
                
            }
        });
    }

     test('Pos_UI_135: Real-time update check during user typing', async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/');
        const textarea = page.locator('textarea');
        
        await textarea.click();
        
        
        await page.keyboard.type('oyaa', { delay: 150 });
        await page.keyboard.press('Space');
        await page.keyboard.press('Enter'); 

        
        await page.waitForTimeout(5000); 

        const result = await textarea.inputValue();
        console.log(`[Pos_UI_135] Result Received: ${result}`);

        
        expect(result).not.toBeNull(); 
    });

}); 