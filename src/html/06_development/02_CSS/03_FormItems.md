# フォーム部品のスタイリング

フォーム部品には、後年に追加されたものもあり、本プロジェクトとの「最初期の DHTML ブラウザからサポートする」方針を難しくしている。相性が悪い。

しかし、CSS ライブラリである手前、全てのフォーム部品にそれなりのスタイルを設定することにする。

というよりも、全てにスタイリングしていく出発点を示す。

## 分類と分類名

1. ライン入力
2. ボタン系
3. その他のフォームアイテム

### 1. ライン入力・グループ

一行入力。属性セレクタに非対応の環境を考慮して、`.line-input` を付ける

1. テキストを入力
  * `input[type=text]`
  * `input[type=password]`
  * `input[type=search]`
  * `input[type=tel]`
  * `input[type=url]`
  * `input[type=email]`
2. 日時 モダンなブラウザがサポート
  * `input[type=datetime-local]`
  * `input[type=date]`
  * `input[type=time]`
  * `input[type=week]`
  * `input[type=month]`
3. 数値 モダンなブラウザがサポート
  * `input[type=number]`
  * `input[type=range]`
4. 色 モダンなブラウザがサポート
  * `input[type=color]`

以上に `<textarea>` を加えたグループを TextField と呼んでいるが、scss のベースクラスにしか存在しない。

### 2. ボタン・グループ

ボタン。属性セレクタに非対応の環境を考慮して、`.btn` を付ける

1. `.btn` を付けるフォームアイテム
  * `input[type=button]`
  * `input[type=submit]`
  * `input[type=reset]`
2. `<button>`

`<button>`, `<a class=btn>`, `<input class=btn>` で見映えが揃うこと。

### 3. その他のフォームアイテム

レガシーブラウザではスタイリングしない。

  * `<select>`
  * `input[type=image]`
  * `input[type=checkbox]`
  * `input[type=radio]`
  * `input[type=file]`
  * `input[type=hidden]`

## ボックスモデル戦略 ―― ボックスモデルを上書きするケース

フォーム部品にはスタイリングの制限がある。通常、ブラウザのバージョンが上がる毎に制限は減り、スタイリングの自由度は上がる。

制限の強いバージョンでは、フォーム部品のデフォルトのボックスモデルを変えることで、他のブラウザとデザインを揃えることのできたケースがあった。

この知見をもとに、TextField とボタンのボックスモデルを次のようにする。


| ブラウザ                                         | TextField     | ボタン        |
|:-------------------------------------------------|:-------------:|:-------------:|
| Modern, IE 8~9                                   | `content-box` | `content-box` |
| IE 5\~5.5(*1), Gecko 1\~1.9.0(*2), Opera 7~8(*3) | `border-box`  | `border-box`  |
| IE 6\~7(*4), Opera 9\~9.3(*5)                    | `content-box` | `border-box`  |
| Gecko 0.6~0.9.9(*2, *6)                          | `border-box`  | `content-box` |

1. IE 5~5.5 のボックスモデルは、常に `border-box` で変更出来ない。
2. Gecko 0.6~1.9.0 に `border-box` を設定
3. デフォルトのボックスモデル。Opera 8.6 以前は、フォーム部品にスタイリングすると問題の起こるプロパティが多い！
4. IE 6~7 は `box-sizing` の変更が出来ない。ボタンだけボックスモデルが `border-box` であることを発見した
5. Opera 9~9.3 の TextField だけ `content-box` を設定
6. Gecko 0.6~0.9.9 のボタンだけ `content-box` にする

### 詳しく

「デザインを揃えるためにボックスモデルを変える」知見は、Search モジュールの開発中に得られた。

Search モジュールは、ライン入力と検索ボタンが横に並ぶだけの、シンプルな UI 部品だ。しかし、対象ブラウザでデザインを一定にするのには、とても難儀した。

Search モジュールの肝は、1行入力エリアと検索ボタンのスタイルが揃っていて、ヘッダーのサイドカラムに収まっていることだ。これを実現するために、ブラウザ・バージョン毎に様々なプロパティを駆使した。そのプロパティのひとつが `box-sizing` だった。

この時に選択したボックスモデルを、フォーム部品全般のスタイリングに水平展開することにした。

## 検証 ―― デフォルトのボックスモデルとボックスモデルの制限

「[フォーム部品の実装状況](../../test/form.html)」「[Interaction of form components](../../test/dynamic-pseudo-classes.html)」のページで検証した。

* デフォルトの `box-sizing` : C or B
  * B は `border-box`, C は `content-box` です。
* `box-sizing` の変更は可能か?
* `padding`

<div class="hscroll">
<table>
<thead>
<tr>
<th rowspan=2>ブラウザ<th colspan=3>ライン入力<th colspan=3><code>&lt;textarea&gt;</code><th colspan=3>ボタン<th colspan=3><code>[checkbox]</code><th colspan=3><code>&lt;select&gt;</code>
<tr>
<th class=v>デフォルト<th class=v>box-sizing変更<th class=v>padding <th class=v>デフォルト<th class=v>box-sizing変更<th class=v>padding <th class=v>デフォルト<th class=v>box-sizing変更<th class=v>padding <th class=v>デフォルト<th class=v>box-sizing変更<th class=v>padding <th class=v>デフォルト<th class=v>box-sizing変更<th class=v>padding
<tbody>

<tr>
<th><span class="ico">IE</span> 5.5<td>B<td>×<td>✔ <td>B<td>×<td>✔ <td>B<td>×<td>✔ <td>B<td>×<td>✔ <td>-<td>-<td>×
<tr>
<th><span class="ico">IE</span> 6~7<td>C<td>×<td>✔ <td>C<td>×<td>✔ <td>C<td>×<td>✔ <td>C(*1)<td>×<td>✔ <td>-<td>-<td>×

<tr>
<th><span class="ico">Opera</span> 7~7.54u2<td>C<td>×<td>× <td>B<td>×<td>× <td>C(*1)<td>×<td>✔ <td>C<td>×<td>× <td>-<td>-<td>×
<tr>
<th><span class="ico">Opera</span> 8~8.54<td>B<td>×<td>(*2) <td>C<td>×<td>✔(*3) <td>C<td>×<td>✔ <td>C<td>×<td>(*2) <td>-<td>-<td>×
<tr>
<th><span class="ico">Opera</span> 9~9.27<td>C<td>×<td>✔ <td>C<td>×<td>✔ <td>C<td>×<td>✔(*4) <td>C<td>×<td>(*2) <td>-<td>-<td>×
<tr>
<th><span class="ico">Opera</span> 9.50~<td>C<td>✔<td>✔ <td>B<td>×<td>✔ <td>B<td>✔<td>✔ <td>C<td>×<td>✔ <td>-<td>-<td>✔(*4)

<tr>
<th><span class="ico">Firefox</span> 0.6<td>B<td>✔<td>✔ <td>B<td>×<td>✔ <td>B<td>✔<td>✔ <td>B<td>✔<td>✔ <td>B(*5)<td>-<td>✔
<tr>
<th><span class="ico">Firefox</span> 1.0<td>B<td>✔<td>✔ <td>C<td>×<td>✔ <td>B<td>✔<td>✔(*7) <td>B<td>✔<td>✔ <td>B(*5)<td>-<td>✔
<tr>
<th><span class="ico">Firefox</span> 1.3<td>C<td>✔<td>✔ <td>C<td>×<td>✔ <td>B(*6)<td>✔<td>✔(*7) <td>B<td>✔<td>✔ <td>B(*5)<td>-<td>✔
<tr>
<th><span class="ico">Firefox</span> 1.6<td>C<td>✔<td>✔ <td>C<td>×<td>✔ <td>B(*6)<td>✔<td>✔(*7) <td>B<td>✔<td>× <td>B(*5)<td>-<td>✔
<tr>
<th><span class="ico">Firefox</span> 1.8<td>C<td>✔<td>✔ <td>C<td>×<td>✔ <td>B(*6)<td>✔<td>✔(*7) <td>B<td>✔<td>✔(*8) <td>B(*5)<td>-<td>✔
<tr>
<th><span class="ico">Firefox</span> 1.9<td>C<td>✔<td>✔ <td>C<td>×<td>✔ <td>B(*6)<td>✔<td>✔(*7) <td>B<td>×<td>× <td>C<td>-<td>✔
</table>
</div>

1. 但しファイルのアップロードボタンは `border-box`
2. 横方向だけ `padding` が増える
3. アップロードボタンは横方向だけ `padding` が増える
4. リストボックスは横方向だけ `padding` が増える
5. 但し、リストボックスは `content-box`
6. 但し、画像送信ボタンは `content-box`
7. アップロードボタンは `padding` が変化しない
8. `border` 無し
