export default {
  title: "等紅綠燈",
  statement: `操場起跑線上有一個紅綠燈，綠燈為a秒，紅燈為b秒，依照綠燈紅燈的順序循環。 有n個小朋友，從操場的起跑線騎腳踏車一起起跑，他們分別騎完一圈的時間為t1..t2..t3.....tn 。若騎到終點時為紅燈，需要等待紅燈結束變為綠燈才可以停止騎車。 求出這n個小朋友共需要等待幾秒的紅燈秒數。`,
  sampleInput: `4 3
3
12 16 25`,
  sampleOutput: `5`,
  code: `#include <iostream>
using namespace std;
int main(){
    int red_light = 0;
    int green_light = 0;
    cin >> green_light >> red_light;
    int children[30];
    int child = 0;
    int sum = 0;
    cin >> child;
    for(int i = 0;i < child;i++){
        cin >> children[i];
    }
    for(int i = 0;i < child;i++){
        // cout << children[i] % (green_light + red_light) << " ";
        // cout << green_light << endl;
        if(children[i] % (green_light + red_light) >= green_light){
            sum = sum + (green_light + red_light) - (children[i] % (green_light + red_light));
        }
        else{
            // cout << "hello" << endl;
           continue;
        }
    }
    cout << sum << endl;
}`,
};
