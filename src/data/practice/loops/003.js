export default {
  title: "翻轉數字",
  statement: `在情報傳遞的過程中，特務們經常使用一種簡單的加密手法：將原本的數字密碼「左右完全反轉」後再傳送出去。例如，原本的密碼是 12345，反轉加密後就會變成 54321。需要注意的是，如果原本的數字尾數包含 0（例如 1200），反轉之後變成 0021，在整數的表示法中，最前面的多餘 0（前導零）應該被自動省略，只保留有效的數字 21。請撰寫一個程式，讀取一個正整數 $N$，並輸出將它各位數字反轉後的結果。`,
  sampleInput: `12345`,
  sampleOutput: `54321`,
  code: 
`#include <iostream>
using namespace std;
int main(){
    int n;
    cin >> n;
    int reversed = 0;

    while(n > 0){
        int digit = n % 10;
        reversed = reversed * 10 + digit;
        n = n / 10;
    }
    cout << reversed << endl;
    return 0 ;
}
`,
};
