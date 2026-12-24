# フォームのサンプル

## 連絡フォーム

<form action='https://www.blogger.com/contact-form.do' class='commonForm' method='post'>
    <input name='blogID' type='hidden' value='5003761485377366537'>
    <div class='commonForm-pair'>
        <label for='cf_name'>名前</label>
        <span class='commonForm-wrap'>
            <input autocapitalize='off' id='cf_name' name='name' placeholder='名前' type='text' class="lineinput">
        </span>
    </div>
    <div class='commonForm-pair'>
        <label for='cf_email'>メール<b>*</b></label>
        <span class='commonForm-wrap'>
            <input autocapitalize='off' id='cf_email' name='email' placeholder='yourmail@example.com' required='required' type='email' class="lineinput">
        </span>
    </div>
    <div class='commonForm-pair'>
        <label for='cf_msg'>メッセージ<b>*</b></label>
        <span class='commonForm-wrap'>
            <textarea col='30' id='cf_msg' name='message' placeholder='メッセージ' required='required' rows='5'></textarea>
        </span>
    </div>
    <div class='commonForm-send'><input class='btn' type='submit' value='送信'></div>
</form>

## メールで更新情報を購読

<form action='https://feedburner.google.com/fb/a/mailverify' class='commonForm'
    method='post'
    onsubmit='window.open("https://feedburner.google.com/fb/a/mailverify?uri=outcloud", "popupwindow", "scrollbars=yes,width=550,height=520"); return true' target='popupwindow'>
    <div class='commonForm-pair'>
        <label for='dl_email'>Email<b>*</b></label>
        <span class='commonForm-wrap'>
            <input autocapitalize='off' id='dl_email' name='email' placeholder='yourmail@example.com' required='required' type='text' class="lineinput">
        </span>
    </div>
    <div class='commonForm-send'>
        <input class='btn' type='submit' value='登録'>
    </div>
    <input name='uri' type='hidden' value='outcloud'>
    <input name='loc' type='hidden' value='ja_JP'>
</form>

## インラインにフォームアイテムを並べる

<form class='commonForm'>
    <input autocapitalize='off' placeholder='yourmail@example.com' required='required' type='text' class="lineinput">
    <a class='btn' href='#now' onclick="this.href='#'+(+new Date)">登録(.btn:link)</a>
    <a class='btn' href='#now'>登録(.btn:visited)</a>
    <button>登録(button)</button>
    <input class='btn' type='submit' value='登録(input[submit])'>
    <input class='btn' type='button' value='登録(input[button])'>
    <input class='btn' type='reset' value='リセット(input[reset])'>
</form>

## 様々なフォームアイテム

<form class='commonForm' method='post'>
    <fieldset class='commonForm-pair'>
        <legend>モンスターの特徴を選んでください:</legend>
        <span class='commonForm-wrap'>
            <input type="checkbox" id="scales" name="scales" checked><label for="scales">大きさ</label><br>
            <input type="checkbox" id="horns" name="horns"><label for="horns">角</label>
        </span>
    </fieldset>
    <fieldset class='commonForm-pair'>
        <legend>希望する連絡方法を選択してください:</legend>
        <span class='commonForm-wrap'>
            <input type="radio" id="contactChoice1" name="contact" value="email">
            <label for="contactChoice1">メール</label><br>
            <input type="radio" id="contactChoice2" name="contact" value="phone">
            <label for="contactChoice2">電話</label><br>
            <input type="radio" id="contactChoice3" name="contact" value="mail">
            <label for="contactChoice3">郵便</label>
        </span>
    </fieldset>
    <div class='commonForm-pair'>
        <label for="avatar">画像ファイルを選択してください:</label>
        <span class='commonForm-wrap'>
            <input type="file" id="avatar" name="avatar" accept="image/png, image/jpeg">
        </span>
    </div>
    <div class='commonForm-pair'>
        <label for="cowbell">範囲を選択してください:</label>
        <span class='commonForm-wrap'>
              <input type="range" id="cowbell" name="cowbell" class="lineinput"
                     min="0" max="100" value="50" step="10">
        </span>
    </div>
    <div class='commonForm-pair'>
        <label for="netscape">ネットスケープ:</label>
        <span class='commonForm-wrap'>
              <input type="image" id="netscape" name="netscape" src="../test/now30_button.gif" alt="ボタン(画像有効)">
        </span>
    </div>
    <div class='commonForm-pair'>
        <label for="netscape">ネットスケープ:</label>
        <span class='commonForm-wrap'>
            <select>
                <option value="nn">ネットニュース
                <option value="com">コメンテーター
                <option value="is">情報社会学
            </select>
        </span>
    </div>
</form>

<p>バナー画像は <a href="https://web.archive.org/web/19961026040131/http://www3.netscape.com/comprod/mirror/netscape_now_program.html">NETSCAPE NOW PROGRAM</a> より。