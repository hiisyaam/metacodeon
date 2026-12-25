"use client";

import { Fragment, useMemo } from "react";

/**
 * Pola untuk mendeteksi potongan kode inline di dalam kalimat biasa:
 * 1. Teks dalam backtick `...`
 * 2. Nama method/fungsi/kompleksitas dengan tanda kurung `()` seperti addFirst(), Node(data), O(1), getDegree(v)
 * 3. Akses field/array dengan titik atau kurung siku seperti head.next, current.next, data.length, adj[v][u]
 * 4. Ekspresi operator kode seperti head == null, top == -1, size--, top++, deg++, head -> null
 * 5. Kata kunci/identifier Java & struktur data yang jelas (null, head, tail, next, prev, temp, current, top, size, dll.)
 */
const POLA_KODE_INLINE =
  /(`[^`\n]+`|\b[A-Za-z_][A-Za-z0-9_.]*\([^()\n]{0,40}\)|\b[A-Za-z_][A-Za-z0-9_]*\.[A-Za-z_][A-Za-z0-9_.]*(?:\[[^\]]*\])?|\b[A-Za-z_][A-Za-z0-9_]*\[[^\]]+\](?:\[[^\]]+\])?|\b(?:head|tail|top|size|current|temp|next|prev|count|deg|front|rear)\s*(?:==|!=|<=|>=|=|\+\+|--|\+=|-=)\s*(?:-?\d+|null|true|false|[A-Za-z_][A-Za-z0-9_.]*)?|\b(?:System\.out\.println|SinglyLinkedList|DoublyLinkedList|CircularLinkedList|ArrayStack|LinkedStack|ArrayQueue|LinkedQueue|BinaryTree|newNode|isEmpty|isFull|removeFirst|removeLast|addFirst|addLast|getFirst|getLast|contains|enqueue|dequeue|peek|push|pop|Node|Object|String|Integer|boolean|void|null|head|tail|next|prev|temp|current|top|size|return)\b)/g;

interface PropsTeksKode {
  teks: string;
  className?: string;
}

/**
 * Menampilkan teks narasi sambil menyorot otomatis setiap potongan kode,
 * nama variabel/pointer, dan setiap kata yang memakai tanda kurung `()`
 * dengan font monospace berbeda serta highlight latar lembut.
 */
export function TeksKode({ teks, className }: PropsTeksKode) {
  const segmen = useMemo(() => {
    if (!teks) return [];
    const hasil: { adalahKode: boolean; isi: string }[] = [];
    let posisi = 0;

    for (const cocok of teks.matchAll(POLA_KODE_INLINE)) {
      const idx = cocok.index ?? 0;
      const mentah = cocok[0];

      if (idx > posisi) {
        hasil.push({ adalahKode: false, isi: teks.slice(posisi, idx) });
      }

      const bersih =
        mentah.startsWith("`") && mentah.endsWith("`")
          ? mentah.slice(1, -1)
          : mentah;
      hasil.push({ adalahKode: true, isi: bersih });
      posisi = idx + mentah.length;
    }

    if (posisi < teks.length) {
      hasil.push({ adalahKode: false, isi: teks.slice(posisi) });
    }

    return hasil;
  }, [teks]);

  if (!teks) return null;

  return (
    <span className={className ? `tg-teks-kode ${className}` : "tg-teks-kode"}>
      {segmen.map((s, idx) =>
        s.adalahKode ? (
          <code key={idx} className="tg-inline-code">
            {s.isi}
          </code>
        ) : (
          <Fragment key={idx}>{s.isi}</Fragment>
        ),
      )}
    </span>
  );
}
