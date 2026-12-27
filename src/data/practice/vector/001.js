export default {
  title: "摩斯密碼解碼器",
  statement: `摩斯密碼（Morse Code）是一種早期的通訊編碼方式，透過點（.）與劃（-）的不同排列組合來表示英文字母。標準的國際摩斯密碼大寫英文字母對照表如下：字母密碼字母密碼字母密碼字母密碼A.-H....O---V...-B-...I..P.--.W.--C-.-.J.---Q--.-X-..-D-..K-.-R.-.Y-.--E.L.-..S...Z--..F..-.M--T-G--.N-.U..-情報站截獲了 $N$ 組敵軍傳送的摩斯密碼電報。每行電報代表一個英文單字，單字中的每個字母編碼之間皆以一個空白隔開。請撰寫一個程式，將這 $N$ 行摩斯密碼解碼並還原成對應的大寫英文單字。`,
  sampleInput: `2


.... . .-.. .-.. ---


... --- ...`,
  sampleOutput: `HELLO
SOS`,
  code: `#include <iostream>
#include <map>
#include <string>
#include <sstream>

using namespace std;

int main() {
    map<string, string> abc_data = {
        {".-", "A"},   {"-...", "B"}, {"-.-.", "C"}, {"-..", "D"},
        {".", "E"},    {"..-.", "F"}, {"--.", "G"},  {"....", "H"},
        {"..", "I"},   {".---", "J"}, {"-.-", "K"},  {".-..", "L"},
        {"--", "M"},   {"-.", "N"},   {"---", "O"},  {".--.", "P"},
        {"--.-", "Q"}, {".-.", "R"},  {"...", "S"},  {"-", "T"},
        {"..-", "U"},  {"...-", "V"}, {".--", "W"},  {"-..-", "X"},
        {"-.--", "Y"}, {"--..", "Z"}
    };

    int n;
    cin >> n;
    cin.ignore(); // 清除換行符號

    string line, code;
    for (int i = 0; i < n; i++) {
        getline(cin, line);
        stringstream ss(line);
        
        while (ss >> code) {
            cout << abc_data[code];
        }
        cout << endl;
    }

    return 0;
}`,
};
