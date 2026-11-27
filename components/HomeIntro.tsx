/** Short presentation of the book on the home page, in the three languages. */
export function HomeIntro() {
  return (
    <section className="home-intro" aria-label="Présentation / About the book">
      <div className="t t-fr" lang="fr">
        <h2>Le Matn al-Akhdari, premier texte de fiqh malikite</h2>
        <p>
          Le <em>Matn al-Akhdari</em> (متن الأخضري) est un court traité de fiqh selon l'école de
          l'imam Mālik. Il expose, dans une langue simple, ce que tout musulman doit savoir pour
          accomplir correctement ses actes d'adoration : la purification rituelle et la prière. C'est
          pourquoi il est souvent le premier texte de fiqh malikite étudié, au Maghreb comme en
          Afrique de l'Ouest, où on l'apprend par cœur dans les écoles coraniques et les maḥḍara.
        </p>

        <h3>L'auteur : ʿAbd al-Raḥmān al-Akhḍarī</h3>
        <p>
          Abū Zayd ʿAbd al-Raḥmān ibn Muḥammad al-Ṣaghīr al-Akhḍarī est un savant algérien de la
          région de Biskra, mort en 983 de l'hégire. On lui doit aussi des textes de logique (
          <em>al-Sullam al-munawraq</em>) et de rhétorique (<em>al-Jawhar al-maknūn</em>), encore
          enseignés aujourd'hui.
        </p>

        <h3>Ce que contient le traité</h3>
        <p>
          Le texte commence par les obligations de la personne responsable (<em>mukallaf</em>) :
          corriger sa foi, apprendre ce qui lui est obligatoire et se repentir. Il traite ensuite de
          la purification (ablutions et grand lavage), du tayammum, des menstrues et des lochies,
          des heures de prière, puis de la prière elle-même : ses conditions, ses obligations et ses
          actes recommandés. Il se termine par un long chapitre sur la prosternation d'oubli (
          <em>sujūd al-sahw</em>).
        </p>

        <h3>Lire le Matn al-Akhdari sur ce site</h3>
        <p>
          Le texte arabe vocalisé suit l'édition de la Mahdara, avec une traduction française et
          anglaise pour chaque paragraphe. Vous pouvez lire l'arabe seul, la traduction seule ou les
          deux côte à côte, masquer les voyelles (tashkīl) pour vous exercer, et partager un
          paragraphe précis en cliquant sur son numéro.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h2>The Matn al-Akhdari, a first text of Maliki fiqh</h2>
        <p>
          The <em>Matn al-Akhdari</em> (متن الأخضري) is a short treatise of fiqh according to the
          school of Imam Mālik. In plain language, it sets out what every Muslim needs to know to
          perform acts of worship correctly: ritual purification and prayer. This is why it is often
          the first text of Maliki fiqh that students learn, in North and West Africa alike, where it
          is memorised in Qur'anic schools and maḥḍaras.
        </p>

        <h3>The author: ʿAbd al-Raḥmān al-Akhḍarī</h3>
        <p>
          Abū Zayd ʿAbd al-Raḥmān ibn Muḥammad al-Ṣaghīr al-Akhḍarī was an Algerian scholar from the
          region of Biskra who died in 983 AH. He also wrote texts on logic (
          <em>al-Sullam al-munawraq</em>) and rhetoric (<em>al-Jawhar al-maknūn</em>) that are still
          taught today.
        </p>

        <h3>What the treatise covers</h3>
        <p>
          The text opens with the obligations of the responsible person (<em>mukallaf</em>):
          correcting one's faith, learning what is obligatory and repenting. It then deals with
          purification (ablution and the full bath), tayammum, menstruation and lochia, prayer
          times, and prayer itself: its conditions, obligations and recommended acts. It ends with a
          long chapter on the prostration of forgetfulness (<em>sujūd al-sahw</em>).
        </p>

        <h3>Reading the Matn al-Akhdari on this site</h3>
        <p>
          The vowelled Arabic text follows the Mahdara edition, with a French and an English
          translation for every paragraph. You can read the Arabic alone, the translation alone or
          both side by side, hide the vowel marks (tashkīl) to practise, and share a specific
          paragraph by clicking its number.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h2>متن الأخضري، أول متن في الفقه المالكي</h2>
        <p>
          متن الأخضري متن مختصر في الفقه على مذهب الإمام مالك، يبيّن بعبارة سهلة ما يجب على المسلم
          معرفته ليؤدي عباداته على الوجه الصحيح: الطهارة والصلاة. ولذلك كان من أول ما يُدرَّس من متون
          الفقه المالكي في المغرب العربي وغرب إفريقيا، حيث يُحفظ في الكتاتيب والمحاضر.
        </p>

        <h3>المؤلف: عبد الرحمن الأخضري</h3>
        <p>
          أبو زيد عبد الرحمن بن محمد الصغير الأخضري عالم جزائري من نواحي بسكرة، توفي سنة ٩٨٣ هـ. وله
          أيضًا في المنطق «السلم المنورق» وفي البلاغة «الجوهر المكنون»، ولا يزالان يُدرَّسان إلى اليوم.
        </p>

        <h3>مضمون المتن</h3>
        <p>
          يبدأ المتن بما يجب على المكلف من تصحيح الإيمان وتعلّم ما يلزمه والتوبة، ثم يتناول الطهارة
          (الوضوء والغسل) والتيمم والحيض والنفاس وأوقات الصلاة، ثم الصلاة بشروطها وفرائضها وسننها
          وفضائلها، ويختم بباب طويل في سجود السهو.
        </p>
      </div>
    </section>
  );
}
