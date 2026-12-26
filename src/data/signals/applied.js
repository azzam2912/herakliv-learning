// Signals and systems, Fourier at work: filters, modulation, sampling. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const APPLIED = [
lesson('filter-ideal', 'terapan', 'Filter ¦ Filters', 'Kenapa filter sempurna mustahil dibuat, dan apa yang dikorbankan filter sungguhan. ¦ Why a perfect filter cannot be built, and what real filters give up instead.', String.raw`
. Sejak teorema konvolusi, setiap sistem LTI adalah **filter**: ia mengalikan tiap frekuensi dengan $H(j\omega)$. Merancang filter berarti memilih bentuk $H$, lalu mencari $h$ yang bisa dibuat. Kesulitannya ada di kata terakhir. ¦ Since the convolution theorem, every LTI system is a **filter**: it multiplies each frequency by $H(j\omega)$. Designing a filter means choosing a shape for $H$, then finding an $h$ that can be built. The difficulty lies in that last word.
# Besar, fase, dan tunda ¦ Magnitude, phase and delay
. Tulis $H(j\omega) = |H|\,e^{j\angle H}$. Besarnya mengatur seberapa kuat tiap frekuensi, dan biasanya digambar dalam desibel, $20\log_{10}|H|$. Fasenya mengatur **kapan** tiap frekuensi sampai. ¦ Write $H(j\omega) = |H|\,e^{j\angle H}$. The magnitude sets how strong each frequency is, usually plotted in decibels, $20\log_{10}|H|$. The phase sets **when** each frequency arrives.
. Sistem tanpa distorsi cuma boleh mengubah volume dan menunda: $y(t) = K\,x(t-t_0)$, jadi $H = Ke^{-j\omega t_0}$. Besarnya datar dan fasenya **garis lurus**. Kalau fasenya nggak lurus, frekuensi yang berbeda terlambat dengan waktu berbeda dan bentuk gelombangnya rusak, walaupun $|H| = 1$ di mana-mana. ¦ A distortionless system may only change the volume and delay: $y(t) = K\,x(t-t_0)$, so $H = Ke^{-j\omega t_0}$. Its magnitude is flat and its phase is a **straight line**. If the phase is not straight, different frequencies are delayed by different times and the waveform is damaged, even if $|H| = 1$ everywhere.
= \tau_g(\omega) = -\frac{d}{d\omega}\angle H(j\omega) \qquad \text{(tunda grup / group delay)}
{! Selubung sinyal pita sempit di sekitar $\omega_0$ tertunda sebesar $\tau_g(\omega_0)$, sedangkan pembawanya tertunda $-\angle H(j\omega_0)/\omega_0$. ¦ The envelope of a narrowband signal around $\omega_0$ is delayed by $\tau_g(\omega_0)$, while its carrier is delayed by $-\angle H(j\omega_0)/\omega_0$.
. **Asumsi:** $x(t) = s(t)\cos\omega_0t$, dengan lebar pita $s$ jauh lebih kecil dari $\omega_0$. Di pita itu $|H|$ hampir konstan dan fasenya hampir lurus: $\angle H(j\omega) \approx \phi_0 - \tau_g(\omega - \omega_0)$ untuk $\omega > 0$. ¦ **Assumption:** $x(t) = s(t)\cos\omega_0t$, where the bandwidth of $s$ is much smaller than $\omega_0$. In that band $|H|$ is nearly constant and the phase nearly straight: $\angle H(j\omega) \approx \phi_0 - \tau_g(\omega - \omega_0)$ for $\omega > 0$.
. Lihat bagian frekuensi positifnya, $\tfrac12s(t)e^{j\omega_0t}$, dengan spektrum $\tfrac12S(j(\omega-\omega_0))$. Kalikan dengan $H$: ¦ Take the positive-frequency part, $\tfrac12s(t)e^{j\omega_0t}$, with spectrum $\tfrac12S(j(\omega-\omega_0))$. Multiply by $H$:
= \tfrac12|H_0|\,e^{j\phi_0}\,e^{-j\tau_g(\omega-\omega_0)}\,S(j(\omega-\omega_0)) \;\longleftrightarrow\; \tfrac12|H_0|\,s(t-\tau_g)\,e^{j(\omega_0t+\phi_0)}
. Tambahkan bagian negatifnya, yang merupakan konjugatnya: $y(t) = |H_0|\,s(t-\tau_g)\cos(\omega_0t + \phi_0)$. Selubungnya bergeser $\tau_g$, pembawanya bergeser $-\phi_0/\omega_0$. $\blacksquare$ ¦ Add the negative part, its conjugate: $y(t) = |H_0|\,s(t-\tau_g)\cos(\omega_0t + \phi_0)$. The envelope moves by $\tau_g$, the carrier by $-\phi_0/\omega_0$. $\blacksquare$
. **Batas berlakunya:** kalau pitanya nggak sempit, kelengkungan fase ikut berperan dan pulsanya melebar (dispersi). Tunda grup juga bisa **negatif** di dekat resonansi tanpa melanggar kausalitas: yang maju hanya puncak yang mulus, bukan informasi baru. ¦ **Where it stops:** when the band is not narrow, the curvature of the phase matters and the pulse spreads (dispersion). Group delay can even be **negative** near a resonance without breaking causality: only a smooth peak moves forward, not new information.
}
# Filter ideal ¦ The ideal filter
. Low-pass ideal meneruskan $|\omega| < \omega_c$ tanpa perubahan dan membuang sisanya. Dari materi 7, respons impulsnya ¦ The ideal low-pass passes $|\omega| < \omega_c$ untouched and discards the rest. From lesson 7, its impulse response is
= h(t) = \frac{\sin\omega_ct}{\pi t}
{! Nggak ada low-pass ideal yang kausal, seberapa pun kamu menundanya. ¦ No ideal low-pass is causal, however much you delay it.
. **Asumsi:** $|H(j\omega)| = 1$ untuk $|\omega|<\omega_c$ dan 0 di luarnya, dengan fase lurus: $h(t) = \frac{\sin\omega_c(t-t_0)}{\pi(t-t_0)}$. ¦ **Assumption:** $|H(j\omega)| = 1$ for $|\omega|<\omega_c$ and 0 elsewhere, with linear phase: $h(t) = \frac{\sin\omega_c(t-t_0)}{\pi(t-t_0)}$.
. Fungsi ini nol hanya di titik terpisah, $t = t_0 + k\pi/\omega_c$. Jadi untuk $t_0$ sebesar apa pun, selalu ada $t < 0$ dengan $h(t) \neq 0$. Menurut materi 4 filternya nggak kausal. $\blacksquare$ ¦ This function is zero only at isolated points, $t = t_0 + k\pi/\omega_c$. So for any $t_0$, however large, there are $t < 0$ with $h(t) \neq 0$. By lesson 4 the filter is not causal. $\blacksquare$
. **Fase lain pun nggak menolong.** $h$ yang kausal nol di seluruh setengah garis. Kalau $H$ juga nol di sebuah pita frekuensi, argumen fungsi analitik dari materi 8 memaksa $H = 0$. Pernyataan tepatnya adalah **kriteria Paley-Wiener**: ada filter kausal dengan besar $|H|$ jika dan hanya jika ¦ **No other phase helps.** A causal $h$ vanishes on a whole half-line. If $H$ also vanished on a band of frequencies, the analytic-function argument from lesson 8 would force $H = 0$. The precise statement is the **Paley-Wiener criterion**: a causal filter with magnitude $|H|$ exists if and only if
= \int_{-\infty}^{\infty}\frac{\left|\ln|H(j\omega)|\right|}{1+\omega^2}\,d\omega < \infty
. Jadi $|H|$ boleh nol di titik-titik tertentu, tapi nggak boleh nol di sepanjang pita, dan nggak boleh turun secepat Gauss. **Batas berlakunya:** untuk data yang sudah tersimpan, kausalitas nggak diperlukan, dan filter ideal bisa didekati sebaik apa pun. ¦ So $|H|$ may be zero at isolated points, but not across a band, and it may not fall as fast as a Gaussian. **Where it stops:** for stored data causality is not required, and the ideal filter can be approximated as well as you like.
}
& potong-sinc Potong $h$ ideal sejauh $\pm D$, lalu tunda sebesar $D$ supaya kausal. Makin panjang tundanya, makin tajam filternya, tapi riak di tepi pita tetap setinggi 9%. ¦ Cut the ideal $h$ at $\pm D$, then delay it by $D$ to make it causal. The longer the delay the sharper the filter, but the ripple at the band edge stays at 9%.
. Grafik itu merangkum seluruh seni merancang filter: **ketajaman dibayar dengan tunda**, dan memotong $h$ begitu saja memunculkan Gibbs lagi, kali ini di sumbu frekuensi. ¦ That graph sums up the whole art of filter design: **sharpness is paid for with delay**, and simply truncating $h$ brings Gibbs back, this time along the frequency axis.
# Filter orde satu ¦ First-order filters
. RC low-pass punya $H = \frac{1}{1+j\omega\tau}$. Besarnya turun 3 dB di $\omega = 1/\tau$, lalu 20 dB per dekade. Rangkaiannya sudah dibahas di Jalur Rangkaian. Di sini kita lihat dari sisi waktu: respons impulsnya $\frac1\tau e^{-t/\tau}$, rata-rata berbobot yang makin melupakan masa lalu. Penghalusan di waktu dan peredaman frekuensi tinggi adalah hal yang **sama**. ¦ An RC low-pass has $H = \frac{1}{1+j\omega\tau}$. Its magnitude is 3 dB down at $\omega = 1/\tau$, then falls 20 dB per decade. The circuit is covered in the Circuits track. Here we look from the time side: its impulse response is $\frac1\tau e^{-t/\tau}$, a weighted average that gradually forgets the past. Smoothing in time and attenuating high frequencies are the **same** thing.
{= Sinyal ECG punya gangguan 50 Hz. Dipakai filter diskrit $y[n] = x[n] - 2\cos\omega_0\,x[n-1] + x[n-2]$ dengan laju sampling 500 Hz. Pilih $\omega_0$, lalu hitung penguatan di 0 Hz dan 10 Hz. ¦ An ECG signal has 50 Hz interference. A discrete filter $y[n] = x[n] - 2\cos\omega_0\,x[n-1] + x[n-2]$ is used at 500 samples per second. Choose $\omega_0$, then find the gain at 0 Hz and 10 Hz.
. Keluarkan faktor tengah: $H = e^{-j\omega}\left(e^{j\omega} + e^{-j\omega} - 2\cos\omega_0\right) = 2e^{-j\omega}(\cos\omega - \cos\omega_0)$. Nolnya tepat di $\pm\omega_0$, dan fasenya lurus. ¦ Pull out the middle factor: $H = e^{-j\omega}\left(e^{j\omega} + e^{-j\omega} - 2\cos\omega_0\right) = 2e^{-j\omega}(\cos\omega - \cos\omega_0)$. Its zeros are exactly at $\pm\omega_0$, and its phase is linear.
. 50 Hz berarti $\omega_0 = 2\pi\frac{50}{500} = 0.2\pi$, $\cos\omega_0 = 0.8090$. Di 0 Hz: $2(1 - 0.8090) = 0.382$. Di 10 Hz: $\omega = 0.04\pi$, $2(0.9921 - 0.8090) = 0.366$. ¦ 50 Hz means $\omega_0 = 2\pi\frac{50}{500} = 0.2\pi$, $\cos\omega_0 = 0.8090$. At 0 Hz: $2(1 - 0.8090) = 0.382$. At 10 Hz: $\omega = 0.04\pi$, $2(0.9921 - 0.8090) = 0.366$.
. Bagi keluarannya dengan 0.382 supaya penguatan DC-nya 1. Kelemahannya: di $\omega = \pi$ penguatannya $2(1 + 0.809)/0.382 = 9.5$ kali, jadi derau frekuensi tinggi diperkuat. Menambahkan kutub di dekat nolnya memperbaiki ini (materi 15). ¦ Divide the output by 0.382 to make the DC gain 1. The weakness: at $\omega = \pi$ the gain is $2(1 + 0.809)/0.382 = 9.5$, so high-frequency noise is amplified. Adding poles near the zeros fixes this (lesson 15).
}
{= Cari respons tangga low-pass ideal, dan lonjakannya. ¦ Find the step response of the ideal low-pass, and its overshoot.
. Integralkan $h$ dan pakai $\int_{-\infty}^0\frac{\sin u}{u}du = \frac\pi2$: ¦ Integrate $h$ and use $\int_{-\infty}^0\frac{\sin u}{u}du = \frac\pi2$:
= s(t) = \int_{-\infty}^{t}\frac{\sin\omega_c\tau}{\pi\tau}\,d\tau = \frac12 + \frac1\pi\mathrm{Si}(\omega_ct), \qquad \mathrm{Si}(v) = \int_0^v\frac{\sin u}{u}du
. Puncaknya saat $h = 0$ pertama kali, $\omega_ct = \pi$: $s = \frac12 + \frac{1.8519}{\pi} = 1.0895$. Lonjakan 8.95%, dan **nggak bergantung pada $\omega_c$**: menaikkan $\omega_c$ hanya menyempitkannya. Persis angka Gibbs, karena jumlah parsial Fourier memang keluaran filter ideal. ¦ The peak is where $h$ first reaches zero, $\omega_ct = \pi$: $s = \frac12 + \frac{1.8519}{\pi} = 1.0895$. An overshoot of 8.95%, and it does **not depend on $\omega_c$**: raising $\omega_c$ only narrows it. Exactly the Gibbs number, because a Fourier partial sum is the output of an ideal filter.
. Waktu naiknya, dari minimum ke maksimum, $2\pi/\omega_c$. Pita dua kali lebih lebar berarti tepi dua kali lebih cepat. ¦ Its rise time, from the minimum to the maximum, is $2\pi/\omega_c$. Twice the bandwidth means edges twice as fast.
}
# Tantangan ¦ Challenges
{ $n$ tahap RC yang sama dan saling terpisah dikaskade. Cari frekuensi $-3$ dB totalnya, dan hampiran untuk $n$ besar. ¦ $n$ identical, isolated RC stages are cascaded. Find the overall $-3$ dB frequency, and an approximation for large $n$.
. $|H|^2 = \left(\frac{1}{1+\omega^2\tau^2}\right)^n = \tfrac12$, jadi $\omega\tau = \sqrt{2^{1/n} - 1}$. ¦ $|H|^2 = \left(\frac{1}{1+\omega^2\tau^2}\right)^n = \tfrac12$, so $\omega\tau = \sqrt{2^{1/n} - 1}$.
. $n = 2$: 0.644. $n = 3$: 0.510. Untuk $n$ besar, $2^{1/n} = e^{\ln2/n} \approx 1 + \frac{\ln2}{n}$, jadi $\omega\tau \approx \frac{0.833}{\sqrt n}$. ¦ $n = 2$: 0.644. $n = 3$: 0.510. For large $n$, $2^{1/n} = e^{\ln2/n} \approx 1 + \frac{\ln2}{n}$, so $\omega\tau \approx \frac{0.833}{\sqrt n}$.
. Cocok dengan materi 3: lebar di waktu tumbuh $\sqrt n$, jadi lebar pita menyusut $\sqrt n$. Kaskade kutub yang sama menghasilkan lonceng Gauss, bukan filter tajam. Untuk filter tajam kutubnya harus **disebar**, dan itu Butterworth. ¦ It matches lesson 3: the width in time grows by $\sqrt n$, so the bandwidth shrinks by $\sqrt n$. A cascade of equal poles gives a Gaussian bell, not a sharp filter. For a sharp filter the poles must be **spread out**, and that is Butterworth.
}
{ Rekaman $x[n]$ dilewatkan filter stabil $h$, hasilnya dibalik waktunya, dilewatkan $h$ lagi, lalu dibalik lagi. Berapa respons frekuensi keseluruhannya? ¦ A recording $x[n]$ goes through a stable filter $h$, the result is time-reversed, goes through $h$ again, and is reversed once more. What is the overall frequency response?
. Balik waktu mengubah $Y(e^{j\omega})$ jadi $Y^*(e^{j\omega})$ untuk sinyal real. Setelah tahap pertama: $HX$. Dibalik: $H^*X^*$. Difilter: $H\,H^*X^*$. Dibalik lagi: $H^*H\,X = |H|^2X$. ¦ For real signals, time reversal turns $Y(e^{j\omega})$ into $Y^*(e^{j\omega})$. After the first pass: $HX$. Reversed: $H^*X^*$. Filtered: $H\,H^*X^*$. Reversed again: $H^*H\,X = |H|^2X$.
. Fasenya **nol** di semua frekuensi, dan redamannya berlipat dua dalam dB. Ini fungsi filtfilt di MATLAB dan SciPy. Harganya: nggak kausal, jadi hanya untuk data yang sudah direkam. ¦ The phase is **zero** at every frequency, and the attenuation doubles in dB. This is the filtfilt function in MATLAB and SciPy. The price: it is not causal, so it only works on recorded data.
}
{ Buktikan bahwa kalau $h(t)$ low-pass dengan $H(0) = 1$, maka $\delta(t) - h(t)$ meloloskan yang dibuang $h$. Kenapa resep ini gagal untuk filter dengan tunda, dan bagaimana memperbaikinya? ¦ Prove that if $h(t)$ is a low-pass with $H(0) = 1$, then $\delta(t) - h(t)$ passes what $h$ rejects. Why does the recipe fail for a filter with delay, and how do you repair it?
. $\delta - h \leftrightarrow 1 - H$. Di $H = 1$ jadi 0, di $H = 0$ jadi 1. $\blacksquare$ ¦ $\delta - h \leftrightarrow 1 - H$. Where $H = 1$ it is 0, where $H = 0$ it is 1. $\blacksquare$
. Dengan tunda $t_0$, $H = e^{-j\omega t_0}$ di pita lolos, dan $|1 - e^{-j\omega t_0}| = 2|\sin(\omega t_0/2)|$ bisa mencapai 2. Bukannya membuang, filter itu malah menguatkan. Perbaikannya: kurangi dari masukan yang **ikut ditunda**, $\delta(t - t_0) - h(t)$. Lalu $e^{-j\omega t_0}(1 - 1) = 0$. ¦ With a delay $t_0$, $H = e^{-j\omega t_0}$ in the passband, and $|1 - e^{-j\omega t_0}| = 2|\sin(\omega t_0/2)|$ can reach 2. Instead of rejecting, the filter amplifies. The repair: subtract from an input that is **delayed as well**, $\delta(t - t_0) - h(t)$. Then $e^{-j\omega t_0}(1 - 1) = 0$.
. RC orde satu punya fase yang nggak lurus, tapi resep awal tetap bekerja: $1 - \frac{1}{1+j\omega\tau} = \frac{j\omega\tau}{1+j\omega\tau}$. Itu tegangan di resistornya. ¦ First-order RC has nonlinear phase, yet the original recipe still works: $1 - \frac{1}{1+j\omega\tau} = \frac{j\omega\tau}{1+j\omega\tau}$. That is the voltage across its resistor.
}
? Fase sebuah filter adalah $-0.002\,\omega$ rad di semua frekuensi. Apa efeknya? ¦ A filter has phase $-0.002\,\omega$ rad at every frequency. What does it do?
+ Menunda semuanya 2 ms ¦ Delays everything by 2 ms
- Merusak bentuk gelombang ¦ Distorts the waveform
- Menggeser frekuensi ¦ Shifts frequencies
- Meredam frekuensi tinggi ¦ Attenuates high frequencies
^ Fase lurus lewat nol berarti tunda murni, $\tau_g = 0.002$ s. ¦ A linear phase through zero is a pure delay, $\tau_g = 0.002$ s.
? $|H| = 1$ di semua frekuensi. Apakah keluarannya pasti sama bentuknya dengan masukan? ¦ $|H| = 1$ at every frequency. Is the output guaranteed to have the same shape as the input?
+ Nggak, fasenya bisa merusak bentuknya ¦ No, the phase can damage the shape
- Ya, selalu ¦ Yes, always
- Ya, kalau sistemnya kausal ¦ Yes, if the system is causal
- Ya, kalau energinya berhingga ¦ Yes, if the energy is finite
^ Ini sistem all-pass. Energinya sama (Parseval), bentuknya belum tentu. ¦ This is an all-pass system. The energy is the same (Parseval), the shape need not be.
? Lonjakan respons tangga low-pass ideal dengan $f_c = 1$ kHz adalah 9%. Berapa kalau $f_c = 100$ kHz? ¦ The step response of an ideal low-pass with $f_c = 1$ kHz overshoots by 9%. What about $f_c = 100$ kHz?
+ 9% ¦ 9%
- 0.09%
- 0.9%
- 0%
^ Tingginya nggak bergantung pada $\omega_c$. Hanya lebarnya yang menyusut. ¦ The height does not depend on $\omega_c$. Only its width shrinks.
? Dua filter dikaskade: redaman 12 dB dan 20 dB di frekuensi yang sama. Totalnya? ¦ Two filters in cascade attenuate by 12 dB and 20 dB at the same frequency. In total?
+ 32 dB
- 240 dB
- 16 dB
- 23.3 dB
^ Penguatan dikalikan, jadi desibelnya dijumlahkan. ¦ Gains multiply, so decibels add.
? Menurut Paley-Wiener, besar mana yang bisa dimiliki filter kausal? ¦ By Paley-Wiener, which magnitude can a causal filter have?
+ $\frac{1}{\sqrt{1+\omega^{20}}}$
- $e^{-\omega^2}$
- 1 untuk $|\omega| < 1$, 0 di luarnya ¦ 1 for $|\omega| < 1$, 0 elsewhere
- 0 untuk $1 < |\omega| < 2$, 1 di luarnya ¦ 0 for $1 < |\omega| < 2$, 1 elsewhere
^ $\ln|H|$ tumbuh hanya seperti $10\ln\omega$, jadi integralnya konvergen. Untuk Gauss $\ln|H| = -\omega^2$ dan integralnya divergen. ¦ $\ln|H|$ grows only like $10\ln\omega$, so the integral converges. For the Gaussian $\ln|H| = -\omega^2$ and it diverges.
? Selubung paket gelombang bergerak dengan... ¦ The envelope of a wave packet is delayed by...
+ Tunda grup ¦ The group delay
- Tunda fase ¦ The phase delay
- Rata-rata keduanya ¦ The average of the two
- Konstanta waktu filter ¦ The filter's time constant
^ $\tau_g = -d\angle H/d\omega$ di frekuensi pembawanya. ¦ $\tau_g = -d\angle H/d\omega$ at the carrier frequency.
`),

lesson('modulasi', 'terapan', 'Modulasi ¦ Modulation', 'Memindahkan suara ke frekuensi radio dan mengambilnya lagi, dengan satu sifat Fourier. ¦ Moving speech up to radio frequencies and bringing it back, with a single Fourier property.', String.raw`
. Suara ada di bawah 20 kHz. Panjang gelombangnya di udara sebagai gelombang radio lebih dari 15 km, dan antena yang efisien harus berukuran sekitar seperempatnya. Lagi pula, semua orang akan bicara di pita yang sama. Solusinya: geser spektrumnya ke tempat lain. ¦ Speech lives below 20 kHz. As a radio wave that is a wavelength of more than 15 km, and an efficient antenna must be about a quarter of that. Besides, everyone would be talking in the same band. The solution: shift the spectrum somewhere else.
# Sifat perkalian ¦ The multiplication property
{! $x(t)\,p(t) \leftrightarrow \frac{1}{2\pi}X(j\omega) * P(j\omega)$, jadi $x(t)\cos\omega_ct \leftrightarrow \tfrac12X(j(\omega-\omega_c)) + \tfrac12X(j(\omega+\omega_c))$. ¦ $x(t)\,p(t) \leftrightarrow \frac{1}{2\pi}X(j\omega) * P(j\omega)$, so $x(t)\cos\omega_ct \leftrightarrow \tfrac12X(j(\omega-\omega_c)) + \tfrac12X(j(\omega+\omega_c))$.
. **Asumsi:** kedua transformasinya ada dan urutan integral boleh ditukar. ¦ **Assumption:** both transforms exist and the order of integration may be swapped.
. Ganti $p(t)$ dengan transformasi baliknya: ¦ Replace $p(t)$ by its inverse transform:
= \int x(t)\left[\frac{1}{2\pi}\int P(j\theta)e^{j\theta t}d\theta\right]e^{-j\omega t}dt = \frac{1}{2\pi}\int P(j\theta)\,X(j(\omega-\theta))\,d\theta
. Untuk $\cos\omega_ct$, $P = \pi\delta(\omega-\omega_c) + \pi\delta(\omega+\omega_c)$. Impuls memilih $\theta = \pm\omega_c$, dan $\frac{\pi}{2\pi} = \tfrac12$. $\blacksquare$ ¦ For $\cos\omega_ct$, $P = \pi\delta(\omega-\omega_c) + \pi\delta(\omega+\omega_c)$. The impulses pick $\theta = \pm\omega_c$, and $\frac{\pi}{2\pi} = \tfrac12$. $\blacksquare$
. **Batas berlakunya:** pengali ini linear tapi **berubah waktu**. Itu sebabnya frekuensi baru bisa muncul, sesuatu yang mustahil untuk sistem LTI. ¦ **Where it stops:** this multiplier is linear but **time-varying**. That is why new frequencies can appear, which is impossible for an LTI system.
}
. Jadi mengalikan dengan pembawa $\cos\omega_ct$ membuat dua salinan spektrum, di $\pm\omega_c$. Lebar pita $W$ di pita dasar menjadi $2W$ di pita radio: **pita samping atas** dan **bawah** membawa informasi yang sama. ¦ So multiplying by a carrier $\cos\omega_ct$ makes two copies of the spectrum, at $\pm\omega_c$. A bandwidth $W$ at baseband becomes $2W$ at radio frequency: the **upper** and **lower sidebands** carry the same information.
@ am-sinkron Demodulasi sinkron: kalikan lagi dengan pembawa yang sama, lalu buang salinan di $2\omega_c$. ¦ Synchronous demodulation: multiply by the same carrier again, then remove the copy at $2\omega_c$.
# Demodulasi sinkron ¦ Synchronous demodulation
{! Kalau pembawa di penerima berbeda fase $\theta$, keluarannya $\tfrac12x(t)\cos\theta$. Dan dua pesan bisa dikirim di pembawa yang sama kalau fasenya berbeda $90°$. ¦ If the receiver's carrier has a phase error $\theta$, the output is $\tfrac12x(t)\cos\theta$. And two messages can share one carrier if their phases differ by $90°$.
. **Asumsi:** $x$ dibatasi di $|\omega| < W < \omega_c$, dan low-pass-nya meloloskan $|\omega| < W$ dan membuang sekitar $2\omega_c$. ¦ **Assumption:** $x$ is limited to $|\omega| < W < \omega_c$, and the low-pass passes $|\omega| < W$ and rejects the region around $2\omega_c$.
= x(t)\cos(\omega_ct)\cos(\omega_ct+\theta) = \tfrac12x(t)\cos\theta + \tfrac12x(t)\cos(2\omega_ct+\theta)
. Filter membuang suku kedua, tersisa $\tfrac12x(t)\cos\theta$. Di $\theta = 90°$ suaranya **hilang sama sekali**. ¦ The filter removes the second term, leaving $\tfrac12x(t)\cos\theta$. At $\theta = 90°$ the sound **disappears completely**.
. Kelemahan itu jadi kekuatan: kirim $x_1\cos\omega_ct + x_2\sin\omega_ct$. Kalikan dengan $\cos$ dan suku $x_2$ memberi $\tfrac12x_2\sin2\omega_ct$, yang dibuang. Kalikan dengan $\sin$ dan yang tersisa $\tfrac12x_2$. $\blacksquare$ ¦ That weakness becomes a strength: send $x_1\cos\omega_ct + x_2\sin\omega_ct$. Multiply by $\cos$ and the $x_2$ term gives $\tfrac12x_2\sin2\omega_ct$, which is removed. Multiply by $\sin$ and what remains is $\tfrac12x_2$. $\blacksquare$
. **Batas berlakunya:** kalau **frekuensinya** meleset $\Delta$, $\theta = \Delta t$ dan volume suaranya berdenyut seperti $\cos\Delta t$. Kesalahan 1 Hz dari 1 GHz sudah terdengar. Karena itu setiap Wi-Fi dan HP punya rangkaian yang mengunci pembawa. ¦ **Where it stops:** if the **frequency** is off by $\Delta$, then $\theta = \Delta t$ and the volume pulses like $\cos\Delta t$. An error of 1 Hz in 1 GHz is already audible. That is why every Wi-Fi chip and phone contains a circuit that locks onto the carrier.
}
. Mengirim dua pesan dengan fase tegak lurus disebut **QAM**. Wi-Fi modern mengirim titik di bidang $(x_1, x_2)$ dengan sampai 4096 pilihan, jadi 12 bit per simbol. ¦ Sending two messages in quadrature is called **QAM**. Modern Wi-Fi sends points in the plane $(x_1, x_2)$ with up to 4096 choices, or 12 bits per symbol.
# AM dan detektor selubung ¦ AM and the envelope detector
. Radio tahun 1920-an nggak mungkin mengunci pembawa. Akalnya: kirim pembawanya sekalian. ¦ Radios of the 1920s could not lock onto a carrier. The trick: send the carrier along.
= s(t) = A\left[1 + m\,x(t)\right]\cos\omega_ct, \qquad |x(t)| \le 1
. Kalau $m \le 1$, $1 + mx(t)$ nggak pernah negatif, jadi selubung $s$ **adalah** pesannya. Penerimanya cukup dioda, kapasitor, dan resistor. Kalau $m > 1$, selubungnya terlipat dan suaranya rusak. ¦ If $m \le 1$, $1 + mx(t)$ is never negative, so the envelope of $s$ **is** the message. The receiver needs only a diode, a capacitor and a resistor. If $m > 1$, the envelope folds over and the sound is distorted.
& am Naikkan $m$ melewati 1 dan lihat selubungnya memantul di nol. ¦ Raise $m$ past 1 and watch the envelope bounce at zero.
{= Pemancar AM mengirim nada tunggal dengan $m = 0.8$, daya pembawa 10 kW. Berapa daya tiap pita samping, dan berapa persen daya yang membawa informasi? ¦ An AM transmitter sends a single tone with $m = 0.8$ and 10 kW of carrier power. How much power is in each sideband, and what percentage carries information?
. $s = A\cos\omega_ct + \frac{Am}{2}\cos(\omega_c+\omega_m)t + \frac{Am}{2}\cos(\omega_c-\omega_m)t$. Daya sebanding dengan amplitudo kuadrat, jadi tiap pita samping punya $\frac{m^2}{4}$ dari daya pembawa: $0.16 \times 10 = 1.6$ kW. ¦ $s = A\cos\omega_ct + \frac{Am}{2}\cos(\omega_c+\omega_m)t + \frac{Am}{2}\cos(\omega_c-\omega_m)t$. Power goes as amplitude squared, so each sideband has $\frac{m^2}{4}$ of the carrier power: $0.16 \times 10 = 1.6$ kW.
. Total $13.2$ kW, dan yang berisi pesan $3.2$ kW, yaitu 24.2%. Bahkan di $m = 1$ efisiensinya hanya $\frac{m^2}{2+m^2} = \tfrac13$. Itulah harga penerima murah. ¦ The total is $13.2$ kW, of which $3.2$ kW carries the message, 24.2%. Even at $m = 1$ the efficiency is only $\frac{m^2}{2+m^2} = \tfrac13$. That is the price of a cheap receiver.
}
# Banyak stasiun sekaligus ¦ Many stations at once
. Beri tiap stasiun pembawa sendiri dengan jarak minimal $2W$, dan spektrumnya nggak bertumpuk. Ini **multipleks frekuensi** (FDM). Penerimanya harus memilih satu pita sempit yang bisa digeser, dan filter seperti itu susah dibuat. ¦ Give each station its own carrier at least $2W$ apart and the spectra do not overlap. This is **frequency-division multiplexing** (FDM). The receiver must select one narrow band that can be moved, and such a filter is hard to build.
. **Superheterodyne** membaliknya: filternya tetap, sinyalnya yang digeser. Kalikan antena dengan osilator lokal $\omega_{LO}$ supaya stasiun yang diinginkan selalu jatuh di frekuensi antara (IF) yang sama. ¦ The **superheterodyne** turns this around: the filter stays fixed and the signal moves. Multiply the antenna signal by a local oscillator $\omega_{LO}$ so that the wanted station always lands at the same intermediate frequency (IF).
{= Radio AM memakai IF 455 kHz dengan osilator lokal di atas stasiun. Kamu menyetel 1000 kHz. Stasiun lain mana yang ikut terdengar kalau filter depannya buruk? ¦ An AM radio uses an IF of 455 kHz with the local oscillator above the station. You tune to 1000 kHz. Which other station will you also hear if the front-end filter is poor?
. $f_{LO} = 1455$ kHz. Mixer menghasilkan $|f - f_{LO}|$ dan $f + f_{LO}$. Yang jatuh di 455 kHz: $f = 1000$ kHz **dan** $f = 1910$ kHz. ¦ $f_{LO} = 1455$ kHz. The mixer produces $|f - f_{LO}|$ and $f + f_{LO}$. What lands at 455 kHz: $f = 1000$ kHz **and** $f = 1910$ kHz.
. 1910 kHz disebut **frekuensi bayangan**, selalu $2f_{IF}$ dari stasiun asli. Setelah mixer keduanya nggak bisa dibedakan lagi, jadi harus dibuang **sebelum** mixer. IF besar menjauhkan bayangan, IF kecil memudahkan filter sempit. Karena itu ada penerima dengan dua IF. ¦ 1910 kHz is the **image frequency**, always $2f_{IF}$ from the real station. After the mixer the two can no longer be told apart, so it must be removed **before** the mixer. A high IF moves the image away, a low IF makes narrow filtering easy. That is why some receivers use two IFs.
}
# Tantangan ¦ Challenges
{ Kedua pita samping membawa informasi yang sama. Rancang sinyal yang hanya punya pita samping atas, dan buktikan bahwa ia bisa didemodulasi seperti biasa. ¦ Both sidebands carry the same information. Design a signal with only the upper sideband, and prove that it can be demodulated as usual.
. Definisikan $\hat x$, **transformasi Hilbert**: $\hat X(j\omega) = -j\,\mathrm{sgn}(\omega)X(j\omega)$, yaitu semua frekuensi digeser fase $-90°$. Maka $x_+ = x + j\hat x$ punya spektrum $X(1 + \mathrm{sgn}\,\omega)$: $2X$ untuk $\omega > 0$ dan **nol** untuk $\omega < 0$. ¦ Define $\hat x$, the **Hilbert transform**: $\hat X(j\omega) = -j\,\mathrm{sgn}(\omega)X(j\omega)$, a $-90°$ phase shift of every frequency. Then $x_+ = x + j\hat x$ has the spectrum $X(1 + \mathrm{sgn}\,\omega)$: $2X$ for $\omega > 0$ and **zero** for $\omega < 0$.
. Geser ke atas dan ambil bagian realnya: ¦ Shift it up and take the real part:
= s(t) = \mathrm{Re}\{x_+(t)e^{j\omega_ct}\} = x(t)\cos\omega_ct - \hat x(t)\sin\omega_ct
. Bagian di sekitar $+\omega_c$ hanya berisi $\omega > \omega_c$: pita samping atas saja, dengan lebar $W$ dan bukan $2W$. ¦ The part around $+\omega_c$ contains only $\omega > \omega_c$: just the upper sideband, of width $W$ rather than $2W$.
. Kalikan dengan $\cos\omega_ct$: $\tfrac12x + \tfrac12x\cos2\omega_ct - \tfrac12\hat x\sin2\omega_ct$. Low-pass menyisakan $\tfrac12x$. $\blacksquare$ ¦ Multiply by $\cos\omega_ct$: $\tfrac12x + \tfrac12x\cos2\omega_ct - \tfrac12\hat x\sin2\omega_ct$. The low-pass leaves $\tfrac12x$. $\blacksquare$
. Dengan fase yang salah, $\hat x$ ikut bocor. Telinga hampir nggak peka terhadap itu, jadi radio amatir memakai SSB untuk suara. ¦ With a wrong phase, $\hat x$ leaks in. The ear hardly notices, so amateur radio uses SSB for speech.
}
{ Kamu nggak punya pengali, cuma dioda yang karakteristiknya $i = av + bv^2$. Bagaimana membuat AM, dan apa syaratnya pada $\omega_c$? ¦ You have no multiplier, only a diode with $i = av + bv^2$. How do you make AM, and what does it require of $\omega_c$?
. Masukkan jumlahnya, $v = x(t) + \cos\omega_ct$: ¦ Feed in the sum, $v = x(t) + \cos\omega_ct$:
= i = \underbrace{ax + bx^2 + \tfrac b2}_{\text{0 sampai / to } 2W} + \underbrace{a\cos\omega_ct\left[1 + \tfrac{2b}{a}x(t)\right]}_{\omega_c \pm W} + \underbrace{\tfrac b2\cos2\omega_ct}_{2\omega_c}
. Suku tengahnya persis AM dengan $m = 2b/a$. Ambil dengan filter band-pass $\omega_c \pm W$. Supaya bebas dari $x^2$, yang lebarnya $2W$, perlu $\omega_c - W > 2W$, jadi $\omega_c > 3W$. Suku $2\omega_c$ menuntut $\omega_c + W < 2\omega_c$, yang sudah terpenuhi. ¦ The middle term is exactly AM with $m = 2b/a$. Extract it with a band-pass filter at $\omega_c \pm W$. To keep clear of $x^2$, which has width $2W$, we need $\omega_c - W > 2W$, so $\omega_c > 3W$. The $2\omega_c$ term requires $\omega_c + W < 2\omega_c$, which already holds.
}
{ Demodulator dibuat dengan **gelombang kotak** $\pm1$ berfrekuensi $\omega_c$, bukan sinus, karena sakelar lebih mudah dibuat dari pengali. Buktikan ini tetap bekerja, dan cari bahaya barunya. ¦ A demodulator uses a $\pm1$ **square wave** at $\omega_c$ instead of a sine, because switches are easier to build than multipliers. Prove that it still works, and find the new danger.
. Gelombang kotak $= \frac4\pi\left(\cos\omega_ct - \tfrac13\cos3\omega_ct + \tfrac15\cos5\omega_ct - \dots\right)$. Suku pertama mendemodulasi seperti biasa, dengan penguatan $\frac4\pi\cdot\frac12 = \frac2\pi$. Suku lain mengalikan sinyal di $\omega_c$ ke $2\omega_c, 4\omega_c, \dots$, semuanya dibuang low-pass. $\blacksquare$ ¦ The square wave is $\frac4\pi\left(\cos\omega_ct - \tfrac13\cos3\omega_ct + \tfrac15\cos5\omega_ct - \dots\right)$. The first term demodulates as usual, with gain $\frac4\pi\cdot\frac12 = \frac2\pi$. The others move the signal at $\omega_c$ to $2\omega_c, 4\omega_c, \dots$, all removed by the low-pass. $\blacksquare$
. **Bahayanya:** stasiun lain di $3\omega_c$ dikalikan $\tfrac13\cos3\omega_ct$ dan jatuh tepat di pita dasar, hanya $-9.5$ dB lebih lemah. Jadi perlu filter di depan. Penerima HP modern memakai beberapa sakelar dengan fase berbeda yang bobotnya meniru sinus, supaya harmonik ke-3 dan ke-5 saling hapus. ¦ **The danger:** another station at $3\omega_c$ is multiplied by $\tfrac13\cos3\omega_ct$ and lands right in the baseband, only $9.5$ dB weaker. So a filter in front is needed. Modern phone receivers use several switches at different phases, weighted to imitate a sine, so that the 3rd and 5th harmonics cancel.
}
? Pesan dengan lebar pita 5 kHz dikirim dengan AM biasa. Berapa lebar pita radionya? ¦ A message with 5 kHz bandwidth is sent with ordinary AM. How much radio bandwidth does it use?
+ 10 kHz
- 5 kHz
- 2.5 kHz
- 20 kHz
^ Dua pita samping, masing-masing 5 kHz. ¦ Two sidebands of 5 kHz each.
? Osilator penerima berbeda fase $60°$. Daya audionya turun jadi berapa? ¦ The receiver oscillator is $60°$ off in phase. The audio power falls to what fraction?
+ $\tfrac14$
- $\tfrac12$
- $\tfrac34$
- 0
^ Amplitudonya $\cos60° = \tfrac12$, dan daya sebanding dengan kuadratnya. ¦ The amplitude is $\cos60° = \tfrac12$, and power goes as the square.
? Kenapa pengali bisa memunculkan frekuensi baru? ¦ Why can a multiplier create new frequencies?
+ Karena berubah waktu ¦ Because it is time-varying
- Karena nggak linear terhadap $x$ ¦ Because it is nonlinear in $x$
- Karena nggak kausal ¦ Because it is not causal
- Karena nggak stabil ¦ Because it is unstable
^ $x \to x\cos\omega_ct$ linear dan stabil, tapi koefisiennya bergantung pada waktu. ¦ $x \to x\cos\omega_ct$ is linear and stable, but its coefficient depends on time.
? $m = 1.2$ dengan detektor selubung. Apa yang terjadi? ¦ $m = 1.2$ with an envelope detector. What happens?
+ Suara terdistorsi karena selubungnya terlipat ¦ The sound is distorted because the envelope folds
- Suara hilang ¦ The sound disappears
- Suara lebih keras tanpa masalah ¦ The sound is louder with no problem
- Lebar pitanya jadi dua kali ¦ The bandwidth doubles
^ $1 + mx$ jadi negatif di sebagian waktu, dan detektor hanya melihat nilai mutlaknya. ¦ $1 + mx$ becomes negative part of the time, and the detector only sees its absolute value.
? Radio FM (stasiun 100 MHz) memakai IF 10.7 MHz dengan osilator di atas. Frekuensi bayangannya? ¦ An FM radio (station at 100 MHz) uses a 10.7 MHz IF with the oscillator above. The image frequency?
+ 121.4 MHz
- 110.7 MHz
- 89.3 MHz
- 78.6 MHz
^ $f + 2f_{IF}$. Pita FM hanya sampai 108 MHz, jadi bayangannya selalu jatuh di luar pita. ¦ $f + 2f_{IF}$. The FM band ends at 108 MHz, so the image always falls outside it.
? $x(t)\cos\omega_ct$ dikalikan $\cos\omega_ct$ lagi. Di mana spektrumnya? ¦ $x(t)\cos\omega_ct$ is multiplied by $\cos\omega_ct$ again. Where is its spectrum?
+ Di 0 dan $\pm2\omega_c$ ¦ At 0 and $\pm2\omega_c$
- Di $\pm\omega_c$ saja ¦ Only at $\pm\omega_c$
- Di 0 saja ¦ Only at 0
- Di $\pm\omega_c$ dan $\pm2\omega_c$ ¦ At $\pm\omega_c$ and $\pm2\omega_c$
^ $\cos^2 = \tfrac12 + \tfrac12\cos2\omega_ct$. ¦ $\cos^2 = \tfrac12 + \tfrac12\cos2\omega_ct$.
`),

lesson('sampling', 'terapan', 'Teorema sampling ¦ The sampling theorem', 'Kenapa deretan angka bisa menyimpan suara tanpa kehilangan apa pun, dan apa yang terjadi kalau syaratnya dilanggar. ¦ Why a list of numbers can store sound without losing anything, and what happens when the condition is broken.', String.raw`
. CD menyimpan 44.100 angka per detik dan membuang semua yang terjadi di antaranya. Akal sehat bilang pasti ada yang hilang. Teorema sampling bilang: kalau nggak ada frekuensi di atas 22.050 Hz, **nggak ada yang hilang sama sekali**. Nilai di antara sampel bisa dihitung tepat. ¦ A CD stores 44,100 numbers per second and throws away everything in between. Common sense says something must be lost. The sampling theorem says: if there are no frequencies above 22,050 Hz, **nothing at all is lost**. The values between the samples can be computed exactly.
# Sampling sebagai perkalian ¦ Sampling as multiplication
. Kalikan $x(t)$ dengan deret impuls $p(t) = \sum_n\delta(t - nT)$. Hasilnya $x_p(t) = \sum_nx(nT)\,\delta(t-nT)$ hanya menyimpan nilai di saat sampel, jadi isinya persis sama dengan deretan angka $x[n] = x(nT)$. ¦ Multiply $x(t)$ by an impulse train $p(t) = \sum_n\delta(t - nT)$. The result $x_p(t) = \sum_nx(nT)\,\delta(t-nT)$ keeps only the values at the sampling instants, so it holds exactly the same information as the list of numbers $x[n] = x(nT)$.
{! **Teorema sampling (Nyquist-Shannon).** Kalau $X(j\omega) = 0$ untuk $|\omega| > W$, maka $x(t)$ ditentukan sepenuhnya oleh $x(nT)$ asalkan $\omega_s = \frac{2\pi}{T} > 2W$. ¦ **The sampling theorem (Nyquist-Shannon).** If $X(j\omega) = 0$ for $|\omega| > W$, then $x(t)$ is completely determined by $x(nT)$ provided $\omega_s = \frac{2\pi}{T} > 2W$.
. **Asumsi:** lebar pita benar-benar terbatas, dan sampelnya tepat serta tak hingga banyaknya. ¦ **Assumptions:** the band is truly limited, and the samples are exact and infinitely many.
. Transformasi deret impuls (materi 7) adalah $P = \omega_s\sum_k\delta(\omega - k\omega_s)$. Perkalian di waktu menjadi konvolusi di frekuensi: ¦ The transform of an impulse train (lesson 7) is $P = \omega_s\sum_k\delta(\omega - k\omega_s)$. Multiplication in time becomes convolution in frequency:
= X_p(j\omega) = \frac{1}{2\pi}X * P = \frac1T\sum_{k=-\infty}^{\infty}X(j(\omega - k\omega_s))
. Sampling membuat salinan spektrum di setiap kelipatan $\omega_s$. Salinan ke-0 mengisi $|\omega| \le W$, dan salinan ke-1 mulai di $\omega_s - W$. Keduanya terpisah tepat kalau $\omega_s - W > W$. ¦ Sampling makes a copy of the spectrum at every multiple of $\omega_s$. Copy 0 occupies $|\omega| \le W$, and copy 1 begins at $\omega_s - W$. They are separate exactly when $\omega_s - W > W$.
. Kalau terpisah, low-pass ideal dengan penguatan $T$ dan batas $\omega_s/2$ mengambil salinan ke-0 saja, dan keluarannya tepat $X(j\omega)$. $\blacksquare$ ¦ If they are separate, an ideal low-pass with gain $T$ and cutoff $\omega_s/2$ extracts copy 0 alone, and its output is exactly $X(j\omega)$. $\blacksquare$
. **Batas berlakunya:** syaratnya **lebih dari** $2W$, bukan sama dengan. $\sin Wt$ yang disampel di $\omega_s = 2W$ memberi $\sin n\pi = 0$ di semua sampel. Dan sinyal berdurasi terbatas nggak pernah benar-benar terbatas pitanya (materi 8), jadi di praktik selalu ada sedikit tumpang tindih. ¦ **Where it stops:** the condition is **more than** $2W$, not equal to it. $\sin Wt$ sampled at $\omega_s = 2W$ gives $\sin n\pi = 0$ at every sample. And a signal of finite duration is never truly band-limited (lesson 8), so in practice there is always a little overlap.
}
. $2W$ disebut **laju Nyquist** sinyal, dan $\omega_s/2$ disebut **frekuensi Nyquist** sistem. Yang pertama sifat sinyal, yang kedua sifat alat. Banyak buku mencampurnya. ¦ $2W$ is the **Nyquist rate** of the signal, and $\omega_s/2$ is the **Nyquist frequency** of the system. The first belongs to the signal, the second to the equipment. Many books mix them up.
# Aliasing
. Kalau $\omega_s < 2W$, salinannya bertumpuk dan dijumlahkan. Setelah itu nggak ada filter yang bisa memisahkannya. Sinus pada $f$ muncul sebagai sinus pada frekuensi yang lebih rendah: ¦ If $\omega_s < 2W$, the copies overlap and add. After that no filter can separate them. A sinusoid at $f$ shows up as a sinusoid at a lower frequency:
= f_{\text{alias}} = |f - k f_s|, \qquad k = \text{bulat terdekat / nearest integer to } f/f_s
& aliasing Sinus 7 Hz (garis) dan sampelnya (titik). Turunkan laju sampling di bawah 14 Hz dan rekonstruksinya jadi sinus lain yang lewat titik yang sama. ¦ A 7 Hz sinusoid (line) and its samples (dots). Lower the sampling rate below 14 Hz and the reconstruction becomes another sinusoid through the same points.
{! Sampel $\cos(2\pi ft)$ dan $\cos(2\pi f_at)$ di laju $f_s$ identik jika dan hanya jika $f_a = \pm f + kf_s$ untuk suatu bilangan bulat $k$. ¦ The samples of $\cos(2\pi ft)$ and $\cos(2\pi f_at)$ at rate $f_s$ are identical if and only if $f_a = \pm f + kf_s$ for some integer $k$.
. **Asumsi:** kosinus dengan fase nol. ¦ **Assumption:** cosines with zero phase.
. Sampelnya $\cos(2\pi fn/f_s)$. ($\Leftarrow$) Kalau $f_a = \pm f + kf_s$, sudutnya $\pm2\pi fn/f_s + 2\pi kn$, dan kosinus genap serta berperiode $2\pi$. ¦ The samples are $\cos(2\pi fn/f_s)$. ($\Leftarrow$) If $f_a = \pm f + kf_s$, the angle is $\pm2\pi fn/f_s + 2\pi kn$, and cosine is even with period $2\pi$.
. ($\Rightarrow$) Sampel di $n = 1$ saja sudah memberi $\cos(2\pi f_a/f_s) = \cos(2\pi f/f_s)$, yang berarti $2\pi f_a/f_s = \pm2\pi f/f_s + 2\pi k$. $\blacksquare$ ¦ ($\Rightarrow$) The sample at $n = 1$ alone gives $\cos(2\pi f_a/f_s) = \cos(2\pi f/f_s)$, which means $2\pi f_a/f_s = \pm2\pi f/f_s + 2\pi k$. $\blacksquare$
. Jadi sumbu frekuensi **terlipat** di kelipatan $f_s/2$, seperti kertas akordeon. **Batas berlakunya:** untuk sinus dengan fase $\phi$, lipatan dengan tanda minus membalik fasenya jadi $-\phi$. Itu sebabnya roda di film terlihat berputar **mundur**. ¦ So the frequency axis **folds** at multiples of $f_s/2$, like an accordion. **Where it stops:** for a sinusoid with phase $\phi$, the fold with a minus sign flips the phase to $-\phi$. That is why wheels in films seem to turn **backwards**.
}
{= Sinyal $x(t) = \cos(2\pi\cdot3000t) + \cos(2\pi\cdot5000t) + \cos(2\pi\cdot13000t)$ disampel di 8 kHz tanpa filter. Frekuensi apa yang terdengar setelah rekonstruksi ideal? ¦ The signal $x(t) = \cos(2\pi\cdot3000t) + \cos(2\pi\cdot5000t) + \cos(2\pi\cdot13000t)$ is sampled at 8 kHz with no filter. Which frequencies are heard after ideal reconstruction?
. Batasnya 4 kHz. 3000 Hz selamat. $5000 \to |5000 - 8000| = 3000$ Hz. $13000 \to |13000 - 16000| = 3000$ Hz. ¦ The limit is 4 kHz. 3000 Hz survives. $5000 \to |5000 - 8000| = 3000$ Hz. $13000 \to |13000 - 16000| = 3000$ Hz.
. Ketiganya jatuh di tempat yang sama, dan karena fasenya nol mereka bertambah: $3\cos(2\pi\cdot3000t)$. Tiga nada berbeda jadi satu nada yang tiga kali lebih keras. Dengan filter anti-aliasing 4 kHz sebelum ADC, yang tersisa hanya nada 3 kHz yang benar. ¦ All three land in the same place, and since their phases are zero they add: $3\cos(2\pi\cdot3000t)$. Three different tones become one tone three times as strong. With a 4 kHz anti-aliasing filter before the ADC, only the true 3 kHz tone would remain.
}
{= Audio 20 kHz disampel di 48 kHz. Filter anti-aliasing analognya Butterworth orde $N$ dengan $-3$ dB di 20 kHz. Yang terlipat ke dalam 20 kHz harus diredam minimal 60 dB. Berapa $N$? Bagaimana kalau laju samplingnya 192 kHz? ¦ 20 kHz audio is sampled at 48 kHz. The analogue anti-aliasing filter is a Butterworth of order $N$, $-3$ dB at 20 kHz. Whatever folds into the 20 kHz band must be attenuated by at least 60 dB. What $N$ is needed? What if the sampling rate is 192 kHz?
. Frekuensi terendah yang terlipat ke bawah 20 kHz adalah $f_s - 20 = 28$ kHz, bukan 24 kHz. Antara 20 dan 28 kHz aliasing boleh terjadi karena jatuhnya di atas 20 kHz. ¦ The lowest frequency that folds below 20 kHz is $f_s - 20 = 28$ kHz, not 24 kHz. Between 20 and 28 kHz aliasing is allowed, because it lands above 20 kHz.
. $10\log_{10}\left(1 + (28/20)^{2N}\right) \ge 60$ memberi $N \ge \frac{\ln(10^6)}{2\ln1.4} = 20.5$, jadi orde **21**. Nggak masuk akal untuk rangkaian analog. ¦ $10\log_{10}\left(1 + (28/20)^{2N}\right) \ge 60$ gives $N \ge \frac{\ln(10^6)}{2\ln1.4} = 20.5$, so order **21**. Not reasonable for an analogue circuit.
. Di 192 kHz: $f_s - 20 = 172$ kHz, $N \ge \frac{13.8}{2\ln8.6} = 3.2$, jadi orde **4**. Itu sebabnya ADC audio modern menyampel jauh di atas kebutuhan, lalu menurunkan lajunya secara digital. ¦ At 192 kHz: $f_s - 20 = 172$ kHz, $N \ge \frac{13.8}{2\ln8.6} = 3.2$, so order **4**. That is why modern audio ADCs sample far above what is needed, then reduce the rate digitally.
}
# Tantangan ¦ Challenges
{ Sinyal radio hanya menempati 20 sampai 25 MHz. Harus disampel di 50 MHz? Cari laju terendah yang bisa dipakai. ¦ A radio signal occupies only 20 to 25 MHz. Must it be sampled at 50 MHz? Find the lowest usable rate.
. Yang dilarang adalah tumpang tindih, bukan frekuensi tinggi. Pita $[f_L, f_H]$ dan bayangan negatifnya $[-f_H, -f_L]$ harus jatuh di lipatan yang sama secara utuh: ¦ What is forbidden is overlap, not high frequency. The band $[f_L, f_H]$ and its mirror $[-f_H, -f_L]$ must each fall entirely inside one fold:
= \frac{2f_H}{m} \le f_s \le \frac{2f_L}{m-1}, \qquad m = 1, 2, \dots, \left\lfloor\frac{f_H}{f_H-f_L}\right\rfloor
. $m_{max} = \lfloor25/5\rfloor = 5$: $10 \le f_s \le 10$. Jadi 10 MHz, dua kali **lebar pita** dan bukan dua kali frekuensi tertinggi, tapi tanpa toleransi. $m = 4$: $12.5 \le f_s \le 13.33$ MHz jauh lebih aman. ¦ $m_{max} = \lfloor25/5\rfloor = 5$: $10 \le f_s \le 10$. So 10 MHz, twice the **bandwidth** and not twice the highest frequency, but with no tolerance. $m = 4$: $12.5 \le f_s \le 13.33$ MHz is far safer.
. Aliasing di sini bekerja sebagai mixer gratis. Syaratnya: filter band-pass di depan, dan ADC yang bukaannya cukup cepat untuk 25 MHz walaupun lajunya rendah. ¦ Aliasing serves here as a free mixer. The conditions: a band-pass filter in front, and an ADC whose aperture is fast enough for 25 MHz even though its rate is low.
}
{ Rekonstruksi tepatnya $x(t) = \sum_nx(nT)\,\mathrm{sinc}\!\left(\frac{t-nT}{T}\right)$ dengan $\mathrm{sinc}(u) = \frac{\sin\pi u}{\pi u}$. Buktikan bahwa fungsi-fungsi sinc tergeser itu saling tegak lurus, lalu turunkan $\int|x|^2dt = T\sum|x(nT)|^2$. ¦ The exact reconstruction is $x(t) = \sum_nx(nT)\,\mathrm{sinc}\!\left(\frac{t-nT}{T}\right)$ with $\mathrm{sinc}(u) = \frac{\sin\pi u}{\pi u}$. Prove that these shifted sincs are orthogonal, then derive $\int|x|^2dt = T\sum|x(nT)|^2$.
. $\mathrm{sinc}\left(\frac{t-nT}{T}\right) \leftrightarrow T e^{-j\omega nT}$ untuk $|\omega| < \pi/T$. Parseval untuk dua sinyal: ¦ $\mathrm{sinc}\left(\frac{t-nT}{T}\right) \leftrightarrow T e^{-j\omega nT}$ for $|\omega| < \pi/T$. Parseval for two signals:
= \int\mathrm{sinc}_n\,\mathrm{sinc}_m\,dt = \frac{T^2}{2\pi}\int_{-\pi/T}^{\pi/T}e^{-j\omega(n-m)T}d\omega = T\,\delta[n-m]
. Jadi $\int|x|^2 = \sum_n\sum_mx(nT)x^*(mT)\,T\delta[n-m] = T\sum|x(nT)|^2$. $\blacksquare$ ¦ So $\int|x|^2 = \sum_n\sum_mx(nT)x^*(mT)\,T\delta[n-m] = T\sum|x(nT)|^2$. $\blacksquare$
. Cara melihatnya: sinyal terbatas pita membentuk ruang vektor, sinc-sinc itu basis tegak lurusnya, dan sampel adalah koordinatnya. Dalam $\Delta t$ detik ada kira-kira $2f_W\Delta t$ koordinat. Kalimat terakhir itu titik awal teori informasi Shannon. ¦ A way to see it: band-limited signals form a vector space, the sincs are an orthogonal basis, and the samples are the coordinates. In $\Delta t$ seconds there are about $2f_W\Delta t$ coordinates. That last sentence is the starting point of Shannon's information theory.
}
{ Di tiap saat sampel kamu mengukur $x$ **dan turunannya** $x'$. Buktikan bahwa laju sampling boleh setengahnya: $\omega_s > W$ sudah cukup. ¦ At each sampling instant you measure $x$ **and its derivative** $x'$. Prove that the sampling rate may be halved: $\omega_s > W$ is enough.
. Dengan $W < \omega_s < 2W$, di tiap $\omega \in (0, \omega_s)$ paling banyak dua salinan bertumpuk: $X(j\omega)$ dan $X(j(\omega-\omega_s))$. Sampel $x$ dan $x'$ memberi ¦ With $W < \omega_s < 2W$, at each $\omega \in (0, \omega_s)$ at most two copies overlap: $X(j\omega)$ and $X(j(\omega-\omega_s))$. The samples of $x$ and $x'$ give
= A = X(j\omega) + X(j(\omega-\omega_s)), \qquad B = j\omega X(j\omega) + j(\omega-\omega_s)X(j(\omega-\omega_s))
. (dikali $T$). Dua persamaan, dua yang tak diketahui, dan determinannya $j(\omega-\omega_s) - j\omega = -j\omega_s \neq 0$. Jadi selalu ada solusi: ¦ (after multiplying by $T$). Two equations, two unknowns, and the determinant is $j(\omega-\omega_s) - j\omega = -j\omega_s \neq 0$. So there is always a solution:
= X(j\omega) = \frac{B - j(\omega-\omega_s)A}{j\omega_s} \qquad\blacksquare
. Umumnya, $M$ pengukuran bebas per saat menurunkan lajunya $M$ kali (Papoulis, 1977). Yang penting jumlah **angka per detik**, bukan jaraknya. ¦ In general $M$ independent measurements per instant lower the rate by a factor $M$ (Papoulis, 1977). What counts is the number of **values per second**, not their spacing.
}
? $x(t) = \cos(200\pi t)\cdot\cos(600\pi t)$. Berapa laju Nyquist-nya? ¦ $x(t) = \cos(200\pi t)\cdot\cos(600\pi t)$. What is its Nyquist rate?
+ 800 Hz
- 600 Hz
- 1200 Hz
- 400 Hz
^ Hasil kalinya berisi $300 \pm 100$ Hz, jadi tertinggi 400 Hz. ¦ The product contains $300 \pm 100$ Hz, so the highest is 400 Hz.
? Roda berjari-jari 8 jeruji berputar 2.9 putaran per detik, difilmkan 24 gambar per detik. Bagaimana kelihatannya? ¦ A wheel with 8 spokes turns 2.9 times per second and is filmed at 24 frames per second. What does it look like?
+ Berputar pelan ke belakang ¦ It turns slowly backwards
- Diam ¦ It stands still
- Berputar pelan ke depan ¦ It turns slowly forwards
- Berputar cepat ke depan ¦ It turns quickly forwards
^ Pola berulang $8 \times 2.9 = 23.2$ kali per detik. $23.2 - 24 = -0.8$, jadi mundur. ¦ The pattern repeats $8 \times 2.9 = 23.2$ times per second. $23.2 - 24 = -0.8$, so backwards.
? Filter anti-aliasing harus dipasang di mana? ¦ Where does the anti-aliasing filter go?
+ Sebelum ADC, sebagai rangkaian analog ¦ Before the ADC, as an analogue circuit
- Sesudah ADC, sebagai program ¦ After the ADC, in software
- Sesudah DAC ¦ After the DAC
- Di mana saja ¦ Anywhere
^ Setelah disampel, alias sudah tercampur dengan sinyal asli. ¦ Once sampled, the alias is already mixed with the true signal.
? $x(t)$ punya laju Nyquist 10 kHz. Laju Nyquist $x^2(t)$? ¦ $x(t)$ has a Nyquist rate of 10 kHz. The Nyquist rate of $x^2(t)$?
+ 20 kHz
- 10 kHz
- 100 kHz
- 5 kHz
^ Mengkuadratkan berarti konvolusi spektrum dengan dirinya sendiri, jadi lebarnya dua kali. ¦ Squaring convolves the spectrum with itself, doubling its width.
? Sinus 9 kHz disampel di 10 kHz. Terdengar di mana? ¦ A 9 kHz sine is sampled at 10 kHz. Where is it heard?
+ 1 kHz
- 9 kHz
- 4 kHz
- 5 kHz
^ $|9 - 10| = 1$.
? $\sin(2\pi\cdot1000t)$ disampel tepat di 2000 Hz mulai $t = 0$. Hasilnya? ¦ $\sin(2\pi\cdot1000t)$ is sampled at exactly 2000 Hz from $t = 0$. What do you get?
+ Semua nol ¦ All zeros
- $\pm1$ bergantian ¦ Alternating $\pm1$
- Sinus 1000 Hz yang benar ¦ The correct 1000 Hz sine
- Semua satu ¦ All ones
^ $\sin(\pi n) = 0$. Itu sebabnya syaratnya lebih dari $2W$. ¦ $\sin(\pi n) = 0$. That is why the condition is more than $2W$.
`),

lesson('rekonstruksi', 'terapan', 'Rekonstruksi dan pengolahan diskrit ¦ Reconstruction and discrete processing', 'Dari angka kembali ke suara, dan bagaimana program menggantikan rangkaian. ¦ From numbers back to sound, and how a program replaces a circuit.', String.raw`
. Alur hampir semua alat modern: sampel sinyal kontinu, olah angkanya, ubah kembali jadi kontinu. Pertanyaannya, dari luar kotak itu terlihat seperti apa? Jawabannya: kalau syarat Nyquist terpenuhi, seluruh rantai itu **persis** sistem LTI kontinu, yang bentuknya kamu tentukan lewat program. ¦ Nearly every modern device follows the same path: sample a continuous signal, process the numbers, turn them back into something continuous. What does that box look like from outside? The answer: if the Nyquist condition holds, the whole chain is **exactly** a continuous LTI system, whose shape you choose in software.
@ olah-diskrit C/D mengubah $x_c(t)$ jadi $x_d[n] = x_c(nT)$. D/C menyambung kembali dengan interpolasi sinc. ¦ C/D turns $x_c(t)$ into $x_d[n] = x_c(nT)$. D/C joins the samples up again by sinc interpolation.
# Padanan filter ¦ The equivalent filter
. Sumbu frekuensinya berbeda satuan. Eksponensial $e^{j\Omega t}$ yang disampel menjadi $e^{j\Omega Tn}$, jadi frekuensi diskritnya ¦ The frequency axes have different units. A sampled exponential $e^{j\Omega t}$ becomes $e^{j\Omega Tn}$, so the discrete frequency is
= \omega = \Omega T \qquad\text{dan / and}\qquad \omega = \pi \;\leftrightarrow\; f = f_s/2
{! Kalau $X_c(j\Omega) = 0$ untuk $|\Omega| \ge \pi/T$, rantai C/D, $H_d$, D/C setara dengan sistem LTI $H_c(j\Omega) = H_d(e^{j\Omega T})$ untuk $|\Omega| < \pi/T$ dan nol di luarnya. ¦ If $X_c(j\Omega) = 0$ for $|\Omega| \ge \pi/T$, the chain C/D, $H_d$, D/C is equivalent to the LTI system $H_c(j\Omega) = H_d(e^{j\Omega T})$ for $|\Omega| < \pi/T$ and zero outside.
. **Asumsi:** masukan terbatas pita, C/D dan D/C ideal, $H_d$ stabil. ¦ **Assumptions:** band-limited input, ideal C/D and D/C, stable $H_d$.
. DTFT dari $x_d[n]$ adalah spektrum $x_p$ dengan sumbu yang diskalakan: $X_d(e^{j\omega}) = \sum_nx_c(nT)e^{-j\omega n} = X_p(j\omega/T) = \frac1T\sum_kX_c\!\left(j\frac{\omega-2\pi k}{T}\right)$. ¦ The DTFT of $x_d[n]$ is the spectrum of $x_p$ with a rescaled axis: $X_d(e^{j\omega}) = \sum_nx_c(nT)e^{-j\omega n} = X_p(j\omega/T) = \frac1T\sum_kX_c\!\left(j\frac{\omega-2\pi k}{T}\right)$.
. Filter mengalikannya dengan $H_d(e^{j\omega})$. D/C mengembalikan sumbunya, mengalikan dengan $T$, dan hanya menyisakan $|\Omega| < \pi/T$: ¦ The filter multiplies by $H_d(e^{j\omega})$. The D/C restores the axis, multiplies by $T$, and keeps only $|\Omega| < \pi/T$:
= Y_c(j\Omega) = T\,H_d(e^{j\Omega T})\cdot\frac1T\sum_kX_c(j(\Omega - k\Omega_s))\Big|_{|\Omega|<\pi/T} = H_d(e^{j\Omega T})\,X_c(j\Omega)
. Di pita itu hanya $k = 0$ yang tersisa karena masukannya terbatas pita. $\blacksquare$ ¦ In that band only $k = 0$ survives because the input is band-limited. $\blacksquare$
. **Batas berlakunya:** tanpa syarat pita, rantainya **berubah waktu**. Menggeser masukan setengah periode sampling mengubah keluarannya secara nyata. Jadi "rantai ini punya respons frekuensi" hanya benar untuk masukan yang sudah difilter. ¦ **Where it stops:** without the band condition the chain is **time-varying**. Shifting the input by half a sampling period really changes the output. So "this chain has a frequency response" is only true for filtered inputs.
}
{= Rancang pendiferensial digital: $H_c(j\Omega) = j\Omega$ untuk $|\Omega| < \pi/T$. Cari $h_d[n]$. ¦ Design a digital differentiator: $H_c(j\Omega) = j\Omega$ for $|\Omega| < \pi/T$. Find $h_d[n]$.
. $H_d(e^{j\omega}) = j\omega/T$ untuk $|\omega| < \pi$. Transformasi balik dengan integral parsial, untuk $n \neq 0$: ¦ $H_d(e^{j\omega}) = j\omega/T$ for $|\omega| < \pi$. Inverse transform by parts, for $n \neq 0$:
= h_d[n] = \frac{1}{2\pi T}\int_{-\pi}^{\pi}j\omega\,e^{j\omega n}d\omega = \frac{\cos\pi n}{nT} - \frac{\sin\pi n}{\pi n^2T} = \frac{(-1)^n}{nT}
. dan $h_d[0] = 0$. Jadi turunan tepat dari sinyal terbatas pita memakai **semua** sampel, dengan bobot $\pm1, \mp\tfrac12, \pm\tfrac13, \dots$ Selisih sederhana $\frac{x[n+1]-x[n-1]}{2T}$ punya respons $\frac{j\sin\omega}{T}$, bagus hanya untuk $\omega$ kecil: di $\omega = \pi/2$ hasilnya cuma $\frac{2}{\pi} = 64\%$. ¦ and $h_d[0] = 0$. So the exact derivative of a band-limited signal uses **all** the samples, with weights $\pm1, \mp\tfrac12, \pm\tfrac13, \dots$ The simple difference $\frac{x[n+1]-x[n-1]}{2T}$ has the response $\frac{j\sin\omega}{T}$, good only for small $\omega$: at $\omega = \pi/2$ it gives just $\frac{2}{\pi} = 64\%$.
}
# Zero-order hold ¦ The zero-order hold
. DAC sungguhan nggak menghasilkan sinc. Ia menahan nilai sampai sampel berikutnya datang, jadi keluarannya tangga. ¦ A real DAC does not produce sincs. It holds each value until the next sample arrives, so its output is a staircase.
{! Zero-order hold setara dengan filter $H_0(j\Omega) = T\,e^{-j\Omega T/2}\,\frac{\sin(\Omega T/2)}{\Omega T/2}$ pada deret impuls. Di tepi pita, $\Omega = \pi/T$, penguatannya turun $\frac2\pi$, yaitu 3.92 dB. ¦ The zero-order hold is equivalent to the filter $H_0(j\Omega) = T\,e^{-j\Omega T/2}\,\frac{\sin(\Omega T/2)}{\Omega T/2}$ acting on the impulse train. At the band edge, $\Omega = \pi/T$, the gain is down by $\frac2\pi$, or 3.92 dB.
. **Asumsi:** nilai ditahan tepat $T$ detik tanpa waktu naik. ¦ **Assumption:** values are held for exactly $T$ seconds with no rise time.
. Tiap impuls $x[n]\delta(t-nT)$ jadi pulsa setinggi $x[n]$ dari $nT$ sampai $(n+1)T$. Jadi $h_0(t) = u(t) - u(t-T)$, dan ¦ Each impulse $x[n]\delta(t-nT)$ becomes a pulse of height $x[n]$ from $nT$ to $(n+1)T$. So $h_0(t) = u(t) - u(t-T)$, and
= H_0 = \int_0^Te^{-j\Omega t}dt = \frac{1 - e^{-j\Omega T}}{j\Omega} = e^{-j\Omega T/2}\,\frac{2\sin(\Omega T/2)}{\Omega}
. Filter rekonstruksi ideal punya penguatan $T$ di pita. Perbandingannya $\frac{\sin(\Omega T/2)}{\Omega T/2}$. Di $\Omega T = \pi$: $\frac{\sin(\pi/2)}{\pi/2} = \frac2\pi = 0.637$. $\blacksquare$ ¦ The ideal reconstruction filter has gain $T$ in band. The ratio is $\frac{\sin(\Omega T/2)}{\Omega T/2}$. At $\Omega T = \pi$: $\frac{\sin(\pi/2)}{\pi/2} = \frac2\pi = 0.637$. $\blacksquare$
. Faktor $e^{-j\Omega T/2}$ adalah tunda setengah sampel, dan itu yang mengurangi margin fase di kontrol digital. **Batas berlakunya:** penurunan ini bisa dibalik dengan filter $\frac{\Omega T/2}{\sin(\Omega T/2)}$, karena di dalam pita $H_0$ nggak pernah nol. ¦ The factor $e^{-j\Omega T/2}$ is a half-sample delay, and it is what eats phase margin in digital control. **Where it stops:** the droop can be undone with a filter $\frac{\Omega T/2}{\sin(\Omega T/2)}$, because $H_0$ is never zero inside the band.
}
& interpolasi Sampel yang sama disambung dengan tiga cara. Geser laju samplingnya: tangga dan garis lurus butuh jauh lebih banyak titik daripada sinc. ¦ The same samples joined in three ways. Move the sampling rate: the staircase and the straight lines need far more points than the sinc.
{= DAC audio 48 kHz dengan ZOH. Berapa redaman di 20 kHz, dan sekuat apa bayangan nada 20 kHz di 28 kHz? Bagaimana kalau di-oversampling 8 kali? ¦ A 48 kHz audio DAC with ZOH. What is the droop at 20 kHz, and how strong is the image of a 20 kHz tone at 28 kHz? What about 8 times oversampling?
. $\left|\frac{\sin\pi f/f_s}{\pi f/f_s}\right|$ di 20 kHz: $\pi\cdot0.4167 = 1.309$, $\frac{0.9659}{1.309} = 0.738$, atau $-2.64$ dB. Di 28 kHz: $\frac{0.9659}{1.833} = 0.527$, atau $-5.56$ dB. Bayangannya cuma 2.9 dB di bawah nada aslinya. ¦ $\left|\frac{\sin\pi f/f_s}{\pi f/f_s}\right|$ at 20 kHz: $\pi\cdot0.4167 = 1.309$, $\frac{0.9659}{1.309} = 0.738$, or $-2.64$ dB. At 28 kHz: $\frac{0.9659}{1.833} = 0.527$, or $-5.56$ dB. The image is only 2.9 dB below the true tone.
. Dengan $f_s = 384$ kHz: di 20 kHz redamannya $-0.04$ dB. Bayangan pertamanya di 364 kHz dengan $\frac{0.1629}{2.978} = 0.0547$, atau $-25.2$ dB, dan jaraknya jauh. Satu RC sederhana cukup membersihkannya. ¦ With $f_s = 384$ kHz the droop at 20 kHz is $-0.04$ dB. The first image is at 364 kHz with $\frac{0.1629}{2.978} = 0.0547$, or $-25.2$ dB, and far away. A simple RC is enough to clean it up.
}
# Invarian impuls ¦ Impulse invariance
. Mau meniru filter analog $h_c(t)$ yang terbatas pita? Ambil sampelnya: $h_d[n] = T\,h_c(nT)$. Buktinya langsung dari rumus sampling: $H_d(e^{j\omega}) = T\cdot\frac1T\sum_kH_c\!\left(j\frac{\omega-2\pi k}{T}\right)$, dan suku $k = 0$ persis yang diinginkan. Kalau $H_c$ nggak terbatas pita (semua filter RC), salinannya bertumpuk dan responsnya menyimpang di dekat $\pi$. Jalan lain tanpa aliasing ada di materi 16. ¦ Want to imitate a band-limited analogue filter $h_c(t)$? Take samples of it: $h_d[n] = T\,h_c(nT)$. The proof comes straight from the sampling formula: $H_d(e^{j\omega}) = T\cdot\frac1T\sum_kH_c\!\left(j\frac{\omega-2\pi k}{T}\right)$, and the $k = 0$ term is exactly what we want. If $H_c$ is not band-limited (every RC filter), the copies overlap and the response is off near $\pi$. Another route without aliasing comes in lesson 16.
# Tantangan ¦ Challenges
{ Tunda sinyal digital sebesar **setengah** sampel. Apa artinya $x[n - \tfrac12]$, dan apa $h[n]$-nya? ¦ Delay a digital signal by **half** a sample. What does $x[n - \tfrac12]$ mean, and what is $h[n]$?
. $x[n-\tfrac12]$ sendiri nggak punya arti. Yang dimaksud: $y_c(t) = x_c(t - T/2)$, jadi $H_d(e^{j\omega}) = e^{-j\omega/2}$ untuk $|\omega| < \pi$: ¦ $x[n-\tfrac12]$ by itself means nothing. What we mean is $y_c(t) = x_c(t - T/2)$, so $H_d(e^{j\omega}) = e^{-j\omega/2}$ for $|\omega| < \pi$:
= h[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi}e^{j\omega(n-\frac12)}d\omega = \frac{\sin\pi(n-\frac12)}{\pi(n-\frac12)}
. Untuk tunda bulat $D$, rumus ini jadi $\delta[n-D]$. Untuk setengah sampel, bobotnya $\frac2\pi, \frac2\pi, -\frac{2}{3\pi}, \dots$ ke dua arah. ¦ For an integer delay $D$ this formula becomes $\delta[n-D]$. For half a sample the weights are $\frac2\pi, \frac2\pi, -\frac{2}{3\pi}, \dots$ in both directions.
. **Cek:** $\sum_nh[n]^2 = 1$ harus berlaku karena $|H| = 1$. $2\cdot\frac{4}{\pi^2}\left(1 + \frac19 + \frac1{25} + \dots\right) = \frac{8}{\pi^2}\cdot\frac{\pi^2}{8} = 1$. ✓ Tunda pecahan dipakai di gitar elektronik, larik mikrofon, dan sinkronisasi modem. ¦ **Check:** $\sum_nh[n]^2 = 1$ must hold because $|H| = 1$. $2\cdot\frac{4}{\pi^2}\left(1 + \frac19 + \frac1{25} + \dots\right) = \frac{8}{\pi^2}\cdot\frac{\pi^2}{8} = 1$. ✓ Fractional delays are used in electronic guitars, microphone arrays and modem synchronisation.
}
{ Interpolasi linear (menyambung titik dengan garis) setara dengan filter apa? Bandingkan redaman bayangannya dengan ZOH. ¦ Which filter is linear interpolation (joining the dots with straight lines)? Compare its image rejection with the ZOH.
. Tiap sampel menjadi segitiga selebar $2T$ dengan tinggi 1. Segitiga adalah $\frac1Th_0 * h_0$ yang digeser ke tengah, jadi ¦ Each sample becomes a triangle of width $2T$ and height 1. The triangle is $\frac1Th_0 * h_0$ moved to the centre, so
= H_1(j\Omega) = T\left(\frac{\sin(\Omega T/2)}{\Omega T/2}\right)^2
. Redaman bayangannya dua kali ZOH dalam dB, dan tanpa tunda. Tapi penurunan di pita juga dua kali, $-7.8$ dB di tepi, dan ia nggak kausal: untuk menggambar garis kamu harus tahu titik berikutnya. ¦ In dB the image rejection is twice that of the ZOH, and there is no delay. But the droop in band doubles too, $-7.8$ dB at the edge, and it is not causal: to draw the line you must know the next point.
}
{ Buktikan bahwa rantai C/D, $h_d = \delta[n]$, D/C nggak tak berubah waktu kalau masukannya $\cos(2\pi f_0t)$ dengan $f_0 = f_s/2$. ¦ Prove that the chain C/D, $h_d = \delta[n]$, D/C is not time-invariant when the input is $\cos(2\pi f_0t)$ with $f_0 = f_s/2$.
. Sampelnya $\cos(\pi n) = (-1)^n$, dan rekonstruksinya sinyal beramplitudo 1. Geser masukannya $t_0 = T/2$: sampelnya $\cos(\pi n - \pi/2) = \sin\pi n = 0$, dan keluarannya **nol**. ¦ The samples are $\cos(\pi n) = (-1)^n$, and the reconstruction is a signal of amplitude 1. Shift the input by $t_0 = T/2$: the samples are $\cos(\pi n - \pi/2) = \sin\pi n = 0$, and the output is **zero**.
. Kalau sistemnya tak berubah waktu, keluaran yang digeser harus tetap beramplitudo 1. Kontradiksi. $\blacksquare$ ¦ If the system were time-invariant, the shifted output would still have amplitude 1. Contradiction. $\blacksquare$
. Di praktik ini terlihat sebagai amplitudo yang "bernapas" saat merekam nada tepat di dekat $f_s/2$: frekuensinya meleset sedikit, jadi fase sampelnya bergeser pelan. ¦ In practice you see this as an amplitude that "breathes" when recording a tone right near $f_s/2$: the frequency is slightly off, so the sampling phase drifts slowly.
}
? $f_s = 8$ kHz dan filter digitalnya low-pass dengan $\omega_c = \pi/4$. Batas analognya? ¦ $f_s = 8$ kHz and the digital filter is a low-pass with $\omega_c = \pi/4$. What is the analogue cutoff?
+ 1 kHz
- 2 kHz
- 4 kHz
- 6.28 kHz
^ $f = \frac{\omega}{2\pi}f_s = \frac18\cdot8000$. ¦ $f = \frac{\omega}{2\pi}f_s = \frac18\cdot8000$.
? Program yang sama dijalankan di laju 16 kHz. Batas analognya jadi... ¦ The same program now runs at 16 kHz. The analogue cutoff becomes...
+ 2 kHz
- 1 kHz
- 500 Hz
- 4 kHz
^ Frekuensi digital tetap $\pi/4$, jadi batas analognya ikut naik bersama $f_s$. ¦ The digital frequency stays $\pi/4$, so the analogue cutoff scales with $f_s$.
? Berapa tunda rata-rata yang ditambahkan ZOH di 1 kHz? ¦ What average delay does a ZOH at 1 kHz add?
+ 0.5 ms
- 1 ms
- 0.25 ms
- 0
^ Setengah periode sampling, dari faktor $e^{-j\Omega T/2}$. ¦ Half a sampling period, from the factor $e^{-j\Omega T/2}$.
? Kenapa spektrum keluaran ZOH punya nol di $f_s, 2f_s, \dots$? ¦ Why does the ZOH output have spectral zeros at $f_s, 2f_s, \dots$?
+ Pulsa selebar $T$ berisi jumlah periode yang utuh di frekuensi itu ¦ A pulse of width $T$ holds a whole number of periods at those frequencies
- Karena sampelnya nol ¦ Because the samples are zero
- Karena filter anti-aliasing ¦ Because of the anti-aliasing filter
- Karena tundanya setengah sampel ¦ Because of the half-sample delay
^ $\int_0^Te^{-j2\pi kt/T}dt = 0$. Jadi bayangan dari DC hilang sempurna. ¦ $\int_0^Te^{-j2\pi kt/T}dt = 0$. So the images of DC vanish completely.
? Rantai C/D, $H_d$, D/C bersifat LTI kalau... ¦ The chain C/D, $H_d$, D/C is LTI when...
+ $H_d$ LTI dan masukannya terbatas pita ¦ $H_d$ is LTI and the input is band-limited
- $H_d$ LTI saja ¦ $H_d$ is LTI, nothing more
- Selalu ¦ Always
- Nggak pernah ¦ Never
^ Tanpa syarat pita, aliasing bergantung pada letak saat sampling. ¦ Without the band condition, aliasing depends on where the sampling instants fall.
? Bobot pertama ($n = 1$) pendiferensial digital ideal dengan $T = 1$? ¦ The first weight ($n = 1$) of the ideal digital differentiator with $T = 1$?
+ $-1$
- $1$
- $\tfrac12$
- $0$
^ $\frac{(-1)^n}{n}$ di $n = 1$. Tandanya terlihat terbalik, tapi $h[-1] = +1$ mengalikan $x[n+1]$, jadi selisihnya ke depan. ¦ $\frac{(-1)^n}{n}$ at $n = 1$. The sign looks reversed, but $h[-1] = +1$ multiplies $x[n+1]$, so the difference points forwards.
`),
];
