export default {
  title: "字串操作",
  statement: `給一個字串 S，有三種字串操作，分別如下

1. 兩兩交換：將字串內相鄰兩個字元交換，例如字串 "apcsntnu" 先分組成 (ap)(cs)(nt)(nu)，將會交換為 (pa)(sc)(tn)(un)，即得到 "pasctnun"。
2. 兩兩排序：將字串內相鄰兩個字元按照字典序排序，字元的字典序為 a < b < ... < z，例如字串 "family" 先分組成 (fa)(mi)(ly)，將會交換成 (af)(im)(ly)，即得到 "afimly"。
3. 完美重排：假設字串長度為 n，將字串內的字元編號為 0, 1, 2, ..., n - 1，將字串分成兩半為 0, 1, ..., n/2 - 1 和 n/2, n/2 + 1, ..., n - 1，並且組合成 0, n/2, 1, n/2 + 1, ..., n/2 - 1, n - 1。例如 "apcsntnu" 拆成 "apcs" 和 "ntnu"，然後交錯成 "anptcnsu"。

給定 k 個操作，請依序操作字串，輸出最後的字串結果。`,
  sampleInput: `apcsntnu`,
  sampleOutput: `1 
2`,
  code: `#include <iostream>
#include <string>
using namespace std;
string Exchange_in_pairs(string S){
    for(int i = 0;i < S.size();i = i+2){
        int temp = 0;
        temp = S[i];
        S[i] = S[i+1];
        S[i+1] = temp;
    }
    return S;
}
string Sort_by_pair(string S){
    for(int i = 0;i < S.size();i = i = i+2){
        if(S[i] > S[i + 1]){
            int temp = 0;
            temp = S[i];
            S[i] = S[i+1];
            S[i+1] = temp;
        }
        else{continue;}
    }
    return S;
}
string Perfect_Rearrangement(string S){
    // cout << "hello" << endl;
    string A;
    string B;
    string ans;   //8
    // cout << A << endl << B << endl;
    // cout << S << endl;
    for(int j = 0;j < S.size()/2;j++){   //j = 0,1,2,3
        // cout << "hello" << endl;
        A += S[j];
        B += S[j+S.size()/2] ;      //s.size = 4
    }
    // cout << A << endl << B;
    int countA = 0;
    int countB = 0;
    for(int i = 0;i < S.size();i++){
        if(i%2 == 0){
            ans += A[countA++];
        }
        else{
            ans += B[countB++];
        }
    }

    // for(int j = 0;j < S.size()/2;j++){   //j = 0,1,2,3
    //         A[j] = S[j];
    //         B[j] = S[j+S.size()/2] ;      //s.size = 4
    //     }
    return ans;
}
int main(){
    string change;
    string S;
    int data[100];
    cin >> S;
    int k = 0 ;
    cin >> k;
    for(int i = 0;i < k;i++){
        cin >> data[i];
    }
    for(int i = 0;i < k;i++){
        if(data[i] == 0){
            change = Exchange_in_pairs(S);
            S = change;
        }
        else if(data[i] == 1){
            change = Sort_by_pair(S);
            S = change;
        }
        else{
            change = Perfect_Rearrangement(S);
            S = change;
         }
    }
    cout << S << endl;
}


//badcfe
`,
};
