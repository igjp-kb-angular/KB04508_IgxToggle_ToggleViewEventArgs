# [Ignite UI for Angular 10.2 新機能] 各onAppended、onOpened、onClosedイベントの引数について

IgxToggleDirective の「追加された」「開いた」「閉じた」の各イベントで受け取る引数を、コンソールに出力するサンプルです。
Ignite UI for Angular 10.2 から、これらのイベントの引数として `ToggleViewEventArgs` が渡されるようになりました。
このサンプルでは、ボタンで IgxToggleDirective を開閉し、各イベントのハンドラーで引数をコンソールに出力します。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] 各onAppended、onOpened、onClosedイベントの引数について](https://kb.jp.infragistics.com/?p=4508)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igxToggle` に、追加、開いた、閉じたの各イベントのハンドラーを指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): 各ハンドラーが `ToggleViewEventArgs` を受け取り、コンソールに出力します。ボタンで `open` と `close` を呼びます。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

ブラウザーの開発者ツールのコンソールを開いて、Toggle ボタンを押してください。

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
