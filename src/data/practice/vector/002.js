export default {
  title: "一個數在電腦裡遞增時需要進位幾次。",
  statement: `對於每個正整數 N ，請輸出以二進制計算 N+1 時所需的進位次數。 `,
  sampleInput: `1
4
7
17
0`,
  sampleOutput: `1
0
3
1`,
  code: `#include <iostream>
#include <cmath>
#include <vector>
#include <string>
using namespace std;

vector<int> ten_to_two(int N){
    vector<int> data;
    int q = 0;
    while(pow(2 , q) <= N){
        q++; 
    }
    q--;
    //data.push_back(1);

    for(int i = q;i >= 0; i--){
        if(N >= pow(2 , i)){
            data.push_back(1);
            N = N - pow(2 , i);
        }
        else{
            data.push_back(0);
        }
    }
    return data;
}

void operation(int N){
    int ans = 0;
    vector<int> test;
    vector<int> test_2;
    // test.push_back()
    test = ten_to_two(N);
    test_2 = ten_to_two(N + 1);
    if(test.size() == test_2.size()){
        for(int i = 0;i < test.size(); i++){
            if(test[i] == 1 && test_2[i] == 0){
                ans++;
            }
        }
    }else{
        test.insert(test.begin(), 0);
        for(int i = 0;i < test.size(); i++){
            if(test[i] == 1 && test_2[i] == 0){
                ans++;
            }
        }
    }
    printf("%d\n", ans);
    // for(int i = 0; i < test_2.size();i ++){
    //     cout << test_2[i] << endl;
    // }
}

int main(){
    int N;
    while(scanf("%d", &N)){
        if(N == 0){
            break;
        }
        operation(N);
    }
}`,
};
