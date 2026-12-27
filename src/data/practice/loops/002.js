export default {
  title: "找出最大的數",
  statement: `在資訊安全檢測中，系統需要從一串連續的字元密碼中，找出 ASCII 編碼值最大的字元作為特徵碼（若輸入為一串純數字，則相當於找出該數字中「最大的單一位數」，例如 39482 的最大位數為 9）。
請撰寫一個程式，讀取一串不含空白的字串，並輸出其中編碼最大的字元`,
  sampleInput: `58291`,
  sampleOutput: `9`,
  code: `include <iostream>
#include <string>
using namespace std;
int main(){
    string a;
    cin >> a;
    char max = a[0];
    int len = a.length();
    for(int i = 0;i < len;i++){
        if(a[i] > max){
            // cout << "original number: " << max;
            max = a[i];
            // cout << " update number: " << max << endl;
        }

    }
    cout << max;
}

`,
};
