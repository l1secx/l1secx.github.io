---
title: Araştırma günlüğü başlıyor
date: 2026-11-28
summary: Site artık yönetim panelinden yazı ekleyebiliyor. Bu ilk yazı, panelin nasıl çalıştığını gösteriyor.
tags: [meta, site]
---

Bu sayfa artık tamamen yönetim panelinden yönetiliyor. Yazı Markdown olarak repoda
`content/blog/` klasöründe duruyor; panelde "Yayınla" dediğimde GitHub'a işleniyor,
ardından site kendini yeniden derliyor.

## Neden böyle bir yapı

- **Sürüm geçmişi:** Her yazı bir Git commit'i. Yanlış bir şey silinirse geri alınır.
- **Sunucu yok:** İçerik GitHub'da, dağıtım GitHub Pages'te. Bakım gerektiren bir
  veritabanı ya da sunucu yok.
- **Güvenlik:** Panel, hesaba özel ve dar yetkili bir erişim belirteciyle çalışıyor.

## Yazı yazmak

Yeni bir yazı eklemek için `/admin` adresini aç, giriş yap ve
**Araştırma Günlüğü** koleksiyonunda "New" düğmesini kullan. Başlık, tarih, özet ve
etiketler alanları doldur; içerik Markdown.

```markdown
## Bölüm başlığı

Normal paragraf. **Kalın**, *italik* ve `kod` destekleniyor.

- Listeler
- Tablolar ve alıntılar da var
```

## Kod blokları

Terminal çıktıları ve betikler de aynı şekilde:

```bash
$ nmap -sV --top-ports 100 example.com
Starting Nmap 7.95 ( https://nmap.org )
```

> Not: Yazılarda HTML etiketleri temizleniyor; yalnızca güvenli Markdown aktarılıyor.

## Sırada ne var

CTF çözümleri, web güvenliği deneyleri ve Linux iç mimarisi üzerine ilk gerçek
yazılar bu sayfalarda görünecek.
