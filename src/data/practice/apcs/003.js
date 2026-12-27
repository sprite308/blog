export default {
  title: "航空拍照圖",
  statement: `給定兩張灰階航空照片 A 和 B，尺寸均為 R x C。現要比對照片 A 和 B 的相似度，比對時允許將 照片旋轉 0°, 90°, 180°, 或 270° 度。

如果兩張照片的原始尺寸不符，則相似度視為 0。在尺寸相同（設為 R x C）時，相似度的定義是對應位置像素值相同個數 S 佔總像素數 R x C 的百分比，計算公式為 floor(S / (R x C) * 100)。輸出這兩張照片經過旋轉之後最高的相似度百分比，結果必須無條件捨去。`,
  sampleInput: `6 5
0 1 1 1 1
0 2 2 2 2
0 3 3 3 3
0 4 4 4 4
0 5 5 5 5
0 6 6 6 6
6 6 6 6 6
5 5 5 5 5
4 4 4 4 4
7 7 7 7 0
8 8 8 8 0
9 9 9 9 0`,
  sampleOutput: `50%`,
  code: `#include <iostream>
#include <vector>
using namespace std;
vector<vector<int>> turn(int R, int C ,vector<vector<int>>& data1){
    int newR = 0;
    vector<vector<int>> temp(C, vector<int>(R));
    for(int i = 0; i < C; i++){
        for(int j = 0; j < R;j++){
            temp[i][j] = data1[R - 1 - j][i];                  
        }                                     
    }
    return temp;
    

    

                                           


// 1 2 3 5  //5 7  (0,0) -> (3,0) R = 4, C = 2
// 4 5 6 7  //3 6  (1,0) -> (3,1)
            //2 5  (1,1) -> (2,1)                                   
            //1 4


}
int main(){
    int R, C;//R列Ｃ行
    int oldR, oldC;
    int same = 0, highest_same = 0;
    vector<vector<int>> data1;
    vector<vector<int>> data2;
    cin >> R >> C;
    oldR = R; oldC = C;

    for(int  i = 0 ; i < R ; i++){
        vector<int> temp;
        for(int j = 0 ; j < C; j++){
            int a = 0;
            cin >> a;
            temp.push_back(a);
        }
        data1.push_back(temp);
    }
    for(int  i = 0 ; i < R ; i++){
        vector<int> temp;
        for(int j = 0 ; j < C; j++){
            int a = 0;
            cin >> a;
            temp.push_back(a);
        }
        data2.push_back(temp);
    }
    for(int z = 0;z < 4;z++){
        data2 = turn(R , C , data2);
        int temp;
        temp = R;
        R = C;
        C = temp;
        if(R == oldR && C == oldC){
            same = 0;
            // cout << "same size" << same << endl;
            for(int i = 0;i < R;i++){
                for(int j = 0;j < C;j++){
                    if(data1[i][j] == data2[i][j]){
                        same += 1;
                    }
                }
            }
            if(same > highest_same){
                highest_same = same;
            }

        }
        else{
            continue;
        }
    }
    //cout << same << endl;
    cout << highest_same * 100 / (R * C)  << "%" << endl;
    // cout << endl;
    // turn(R , C, data1);
    // for(int i = 0;i < C ; i++){
    //     for(int j = 0;j < R ; j++){
    //         cout << data1[i][j]<<" ";
            
    //     }
    //     cout << endl;
    // }

}
`,
};
