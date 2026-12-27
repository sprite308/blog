export default {
  title: "從 1 加到 N",
  statement: `有多筆測資以EOF為結束,第一行有一個正整數n(1<=n<=1000)，代表有幾個數字要請你幫忙排
第二行有n個可以用int儲存的正整數`,
  sampleInput: `5`,
  sampleOutput: `15`,
  code: `#include <iostream>
#include <vector>

using namespace std;

int main(){
    int n = 0;
    cin >> n;
    vector<int> data;

    for(int i = 0; i < n; i++){
        int a;
        cin >> a;
        data.push_back(a);
    }

    sort(data.begin(), data.end());
    for(int i = 0; i < n; i++){
        cout << data[i] << " ";
    }
    cout << endl;
}`,
};
