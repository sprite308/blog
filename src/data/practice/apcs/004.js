export default {
  title: "成績指標",
  statement: `一次考試中，於所有及格學生中獲取最低分數者最為幸運，反之，於所有不及格同學中，獲取最高分數者，可以說是最為不幸，而此二種分數，可以視為成績指標。
請你設計一支程式，讀入全班成績(人數不固定)，請對所有分數進行排序，並分別找出不及格中最高分數，以及及格中最低分數。
當找不到最低及格分數，表示對於本次考試而言，這是一個不幸之班級，此時請你印出「worst case」；反之，當找不到最高不及格分數時，請你印出「best case」。
( 註：假設及格分數為 60 )。`,
  sampleInput: `10
0 11 22 33 55 66 77 99 88 44`,
  sampleOutput: `0 11 22 33 44 55 66 77 88 99
55
66`,
  code: `#include <iostream>
#include <vector>
#include <cmath>
using namespace std;

void Sort(vector<int>& A){
        int temp = 0;
        for(int i = 0;i < A.size() - 1;i++){
            for(int j = 0;j < A.size() - 1;j++){
                if(A[j] > A[j + 1]){
                    temp = A[j];
                    A[j] = A[j + 1];
                    A[j + 1] = temp;
                }
            }
        } 
}
int main(){
    vector<int>A;
    vector<int>safe;
    vector<int>not_safe;
    int n;
    cin >> n;
    for (int z = 0;z < n;z++){
        int l;
        cin >> l;
        A.push_back(l);
    }
    Sort(A);
    for (int z = 0;z < n;z++){
        cout << A[z] << " ";
    }
    cout << endl;
    for(int i = 0;i < n;i++){
        if(A[i] >= 60){
            safe.push_back(A[i]);
        }
        else{
            not_safe.push_back(A[i]);
        }
    }
    if(not_safe.size() > 0){
        cout << not_safe[not_safe.size() - 1] << endl;
    }
    else{
        cout << "best case" << endl;
    }
    if(safe.size() > 0){
        cout << safe[0];
    }
    else{
        cout << "worst case" ;
    }
}

`,
};
