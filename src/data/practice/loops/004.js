export default {
  title: "Hardwood species",
  statement: `美國國家資源局使用衛星影像技術來調查森林中的樹種，你的任務就是根據輸入的樹木名稱，計算各樹種所佔的百分比。`,
  sampleInput: `2

Red Alder
Ash
Aspen
Basswood
Ash
Beech
Yellow Birch
Ash
Cherry
Cottonwood
Ash
Cypress
Red Elm
Gum
Hackberry
White Oak
Hickory
Pecan
Hard Maple
White Oak
Soft Maple
Red Oak
Red Oak
White Oak
Poplan
Sassafras
Sycamore
Black Walnut
Willow

Red Alder
Ash
Ash
Aspen`,
  sampleOutput: `Ash 13.7931
Aspen 3.4483
Basswood 3.4483
Beech 3.4483
Black Walnut 3.4483
Cherry 3.4483
Cottonwood 3.4483
Cypress 3.4483
Gum 3.4483
Hackberry 3.4483
Hard Maple 3.4483
Hickory 3.4483
Pecan 3.4483
Poplan 3.4483
Red Alder 3.4483
Red Elm 3.4483
Red Oak 6.8966
Sassafras 3.4483
Soft Maple 3.4483
Sycamore 3.4483
White Oak 10.3448
Willow 3.4483
Yellow Birch 3.4483

Ash 50.0000
Aspen 25.0000
Red Alder 25.0000`,
  code: `#include <iostream>
#include <map>
#include <vector>
#include <string>
#include <iomanip>
using namespace std;


int main(){
    
    int v = 0;
    int n = 0;
    cin >> n;
    string line;
    getline(cin, line);
    getline(cin, line);
    // if(line.empty()){
    //     cout << "true";
    // }
    for(int i = 0;i < n;i++){
        map<string, int> Tree_data;
        vector<string> Treeee;
        string temp = "";
        while(getline(cin , temp)){
            if(temp.empty()){
                // cout << "test i = " << i << endl;
                // cout << "Tree size = " << Treeee.size() << endl;
                break;  
            }
            Treeee.push_back(temp);
            v = Treeee.size();
        }
        for(int i = 0;i < Treeee.size(); i++){
            Tree_data[Treeee[i]] += 1;
        }

        //cout << "test cout" << endl;
        cout << endl;
        for(auto x : Tree_data){
            int sum = 0;
            double ans = (double)x.second * 100/Treeee.size();
            cout << x.first << " " << fixed << setprecision(4) << ans  << endl;
        }
    }

    
    
}

`,
};
