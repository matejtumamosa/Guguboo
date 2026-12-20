/*
 * GUGUBOO MASTER 4.5 – Pozývací kód a PIN (Samo 2. 12. 2026).
 *
 * 1) Pozývací kód: appku otvorí len ten, kto dostal kód (testerky, ~30 ľudí). Kód sa zadá raz pri prvom spustení.
 *    V appke (verejné repo) sú len odtlačky kódov (PBKDF2-SHA256, 150 000 opakovaní) – samotné kódy má len tím (mimo repa).
 *    Kontrola je v telefóne (bez servera, nič sa neposiela): náhodného návštevníka zastaví, technicky zdatného človeka nie.
 *    Nahrádza „overenie e-mailom“ z callu 1. 12. – bez zbierania e-mailov a bez servera.
 * 2) PIN (4 číslice): povinný – nastaví sa po úvode (alebo pri prvom otvorení novej verzie). Appka sa zamkne pri otvorení a po 5 minútach
 *    na pozadí. V telefóne je len odtlačok PIN-u (PBKDF2 s náhodnou soľou). Zabudnutý PIN sa nedá obnoviť – len vymazať údaje
 *    a vrátiť ich zo zálohy. PIN ani kód nie sú v zálohe.
 * Ukážka (app.html?ukazka=…) a testy (window.__g2NoGate) sú bez kódu aj PIN-u.
 */
(function initG2Pin() {
  "use strict";
  const KEY_BETA = "guguboo-m-beta";
  const KEY_PIN = "guguboo-m-pin";
  const LOCK_AFTER = 5 * 60000;
  const ITER = 150000;
  const CODE_SALT = "guguboo-beta-2026";
  // Odtlačky pozývacích kódov (hex). Kódy: súbor u Sama a Mateja (nie v repe). Nový kód = nový odtlačok sem.
  const CODE_HASHES = [
    "7353d9dd38d1b7217b5236ceb6d741d7e25f8058abcddf87d015b923434387ec", "a3f2701b08366afbc0b7d82d246d061c7d550917d84c6b8557a6a5aa47f9604a",
    "7d43c5ec13e266530c1fcf46f08abcd75d27bc7829650660530ea10d4dc87418", "e36d2f7071ea4f2d8af11e87dc77e6c4375fde73b80a2ff898c5f75d9c321b9b",
    "56db4fe95833eea4ee863c2fc8023497829c0ebb845a4ce552cf616555958c3f", "fbdf3044d19dee74fa816a4f403ef8dad1c5d740d5c90c1d0b42fa07e8ae2b0b",
    "ca105328a63e43ae5393e6b586d62cc7f766900440daf9c35f92be66100f6e03", "0cd354722b7dcbf94470538591416d7b352e9012924e0f56b02b6cfc8427c6a8",
    "59c0f0e83ffd85d49c615043481be05fdcb5a2ddb116d0d068201527bb52fb14", "6b78dff7312b64b1ff132de14be67373487e7a4dad057febfbc05746e364db04",
    "dd6dabc4e1bc5ab87b398b5b3c25908701053b9f86b6b6d233809e6c162ee615", "774dda95077c716fab0af077044366bb6fb5f64744da9c9c98079b483934fd46",
    "48f40770985d14018cb81efebcc916342eb61457d7eccd96e4bbd452b1a8a0d6", "64c5c80d2ee8738f89e26751e4c2d555ce9f303ca40d41a2385314a6968482d4",
    "983cd5d0646775f0cd5f6142a19cc210db2651dda955fa692ce62f79f9e29991", "4b0aa4411f29ec26171e8e9a55240362d60f88dc97d71a2ef0f669019834e315",
    "a7e10b4ede31beb5ee105a9b9870635439320abb78e8d915d73364b6af1fd24d", "77bee0d36b6403527cb31d3e1445f90f2d0926d27af4783721625627126f2fbe",
    "620b180544ffd37c5f35093ecec893b4883b91b7520e25a56fec7d5655a6f47d", "faffe5b974ca24f8129da43ca231736a9cd742df70fa12ad3d794feed116bc7f",
    "f9956e2bf3861495bff5bd7c090e07c0d57fc64435fa3eabeb8dde819dcc4fab", "d5c363631ba1454422469a5d4666b941c289732f4ee2faf09a7529cdad0c1612",
    "5c5d5bbfce21167a1dd8ed36b42b9b81eceb1e335f75b1c2ccf5c74bf6eb0130", "2e4036c66c8f54f95b7e7cf6b09606b57c0fbc7af0fc973ed58a4542f34b250a",
    "a9ef3d8bd301ef6f726a4542c2d09c85ba0b56a7b1d738942c2f0c1530741115", "5344f789d0c5dd5896dee30dd337383531c797dadc8e51705d1a4972599f9ff4",
    "1d2309c1c480bc0a4fc08699bebdca64b109b9df8d85fc8057fd52cd65367bee", "4ef37cddc49743ca0e70f732d2ebf13f1bb7c923ee8c72d29b6eff4b08113f86",
    "1046ea938c8c8882a889a0d6e9cc1bc8f8726d6dc11057dd60d5a790be71152f", "e064115d07b44f0442e9e0c1e24550abd1735f6671e1918ec610a2da60fd1fea",
    // Master 4.6.2: kódy 31 a 32 = Samo (druhý počítač), kódy len u Sama
    "753c21ac528865d42bd5452d102ef2f8b121918a8f56d594777fe329bf9874c3", "aac6dd6cc66b5ce9b2e4675b1029f04cabc531b259ca992ec2521f64c1ed8770",
    // Master 4.6.5 (3. 12., Matej a Samo): kódy 33–232 = automatické schvaľovanie prihlášok z webu (netlify/functions/schvalit.mjs).
    // Kód vzniká z tajomstva v nastaveniach Netlify (netlify/functions/_lib/kod.mjs), tu sú len odtlačky. Poradie = číslo kódu, nemeniť.
    "ad3ed94e0b596f7be1b8227012920cbccc68e766d2aceafd926385bd249a9e26", "af6d2b0442e5938023a29a11ad58a73b1a00a0a1044ecebde875ce1c52b20905",
    "24b5b4a80a9183ade375281943b53cc1b59d0e7694b47deddccfc02655a10350", "f74b379cf954e2168d9b7ff1e3382a6bbeadda10a390101089a3a47811347739",
    "797023d40e53f84a573eb676f386aec17b35a075d0517804558984efb6bca44f", "e9bfc9c2d7156f41ffcb4b7e80064d5fb0ef6f064b5df953a9f9a2b0c1d2d47b",
    "c79fa56c92d22e7021b74a7e3b172e38ca2f01a7862ee960e2f966db5953f7bc", "e9e5c7319229066b83e520e62e4642b409c34a4d939fc34d3fcccae766b39cee",
    "af1ded77e6c5ff235dd6cc91d778e9ed36c7b9cfdee00d2cb29fd3c0a9004401", "f5a5c8576c93aad9cb939eedc20025b6ed460d8583abe78a731e11bbcc02729d",
    "d65031814fba78f2c94bf0fe68c3fe14fbfd30ad87503226ccbc66a671fcc55e", "029663788d857001dec4423548c47da01694bdb0ecdd7cd3480691af7204020e",
    "4044169e589c5faff36b281892cb0916470461ef98cba47c3bcb19ff1bda78b2", "ef59173932dc97d145a8f5b96915980c7298d2576a6257f75ac6f26b88e883c0",
    "a747f19b90d36e70f03eafe1f4ccd98aed0162e939c6a2a1a011ce4e8d39834e", "a0a47a5685df33800c3b435725cebc259dcf8cb21ae15ac1970e36e1e7c12da0",
    "c1eb2b5ba1c8cdacd715b0cfdaa37fefa690f8b9fabf773ea5d47bca2decd2cd", "874f262089734ec6233a9af15aeab558d6cb19969739f3058e5717861ecb87c8",
    "65c33c7c7ff44b25c28e5b23318f26bee268f7f33cd6aad55670a3061c73ad16", "743bd7d6bcefcbd142284f0fe17eadbe92937f6894a6bc7424f03ef06cf0ce7f",
    "d80a8ecb43a2f7b7f7fa9007b3d3ac824b9e7a1a5fd743070952c286e9b4829d", "b55493affeab9771cc09edb5b6089f88c79ed795c5798de713a90d6c1cfd03b6",
    "fad999a44c50f0472c2cb890777166bc6c787abdaff3e3781dcf1c7543a5a0b8", "c2eef43440808616948258cd525c54fe0ad0d4aa03ddf63813f6b6f0df38326f",
    "e14485c0656f9e3ae4033b1a8a54531452ff3ceb0884f5ca2dd3e979f672c37d", "56fea8fb35e50cd266401d6834875e228ab78ede47b22b865bd95aebdd9820d2",
    "657c760dbddf5991b17b56c08f32ea4ff72ab68c21201c99c8383f25090f9884", "5707a9396f95a093b81a151b4d5b45a5b7ac7e50ecf10eb1035c5112f64032c3",
    "3fa3b349796d9d1e6d7f5570f80723a9c36ae9a86fcf0487a5e3ca817c834ac0", "150dc435ab9d607c29eedf9d7ef5e816f3ee315bd0c73996686038d8f05ce3f1",
    "4ea8cefd86a3f25c1379412e00bac1fc14d1d6ce46a0602497da8cc8dbbb3754", "f0778e285a7589ca05e0828921e08e3075416ab81a7010bf3ea30be8813165c0",
    "4d18a93bce8b661ec8d976f7dd28353653bfcf244234632d3d67f841b6b68b6d", "fa492d5bd0af2c8625334073b539c6d4bac2fa01f3a18844817e49d1e8ce287e",
    "ac10124253e6812ae11b32628579349e3ee0807b22dc0adaf1ad237ac72c40eb", "e539b4cc073d79c72793ee054cc477cd34ded7e676e7465a6c62a3a8f8fb3d53",
    "75a6078a1d89876f6292b5138a38136b9efc5dc3ffd789a0d5d4a16952359789", "1743994da01d2bec41690024076ebded10b6d0da1a3aff6829e903aa4695addc",
    "86e10cebdfe7ed548afb354d79fba61281ffd575477df0fbabcbfbd96f2545c3", "cd7eec21e6684da1818043f3fa86cc3a6ae4b59177cb321540a5ed85c45c3055",
    "8b4696a40d2c66faf726a5ba4e9d134a040959e0529144b9ca39fed87c9eae98", "44c15791aa5c19b92aea820e3650150e5188dbf74d213e928078eae999adc89a",
    "cf26922c3e1ec416f38316eb57396fd403a442ce61e1cc05108bc8c326862f84", "4582bf4f3a40c0c5c7f4a92d36c8794f3ae8d75f1d8d8da9b55b4440f02c387b",
    "a769a88d2d0de8408ac67a815cc03135700019a5a65c9c3f8c0039ab1afbbf48", "eda3e54af4dfea70d7c7fb199abca550869d05e1a4bc36e41a8b7743308ed914",
    "f7697518f775ac5372a5bfc33882ed31344a394f508551cfdcd76db1baf9b704", "598c4c8d28fab0ff7cc3fea09d73e08bc9352be1832663a70f5c84fadb4131c3",
    "9e2455482680b28e5d0ced43495a2881bbda12106165c9a3c8c4788d381616d3", "fe7b3ee13dcf6228f190131a6083655dc3cddbc4eaffea033c39f521fd281225",
    "a08a12a3edba3cd34670c02a93c2c2c6a5c3ec3e2f584c081ca4aa81db17824a", "b98e95ba5459d6800a42f07f982903c274ababf1c19299f20588e614e391df97",
    "c0bccb6568246804f7bf94147ad3d17eab5bc8710bf7d43200d10d8602270e2e", "063306498a2256ab4aa894df9d0538561a679537d8b182fa1801af786dfba7b9",
    "04bb996055a112d70053eb3d90db9f92cd16a556a0f966536190141f6a70023a", "58226e24ff8e990e4e4def18e68c004756b759f5412be4277a4bcaf187ec4a9b",
    "9b7eff2b79ca6c86bbc6e370aa77c9b93949b5ab75af4c6b54c054c0efcf8cf7", "eaeb8e5535cf429cf0607065c13e56433b8b7b5c3e34043aafcdb2b96a42552c",
    "237c96d07653a553245341adf8dec634d9231ac9a8a64c54cd402fc9773b5e26", "0662a51c12a724ba81e585db0c3dd2239140372cd931d60e462cb8b71e7e168a",
    "0c8b5b8c0288282e6dc8633f32c3cfabe21a6864498716c0fee26dd124e67d9a", "4be2006ce2f6fc1890888c613967ba5a003a9ed071bc40064dc6f99019305dc5",
    "6f983b6a5ae017c921fd5527a86183a7c3e56a6da1ec99329d964df65a029112", "7cf9c8f3780647e160d04cee208c2896708be7a5e00598bb8ec0efbfda32ba2a",
    "dda6cbb0eeb7c4982bc5295bd4bb722d6f7dab430056b573467da156afd6dd21", "c77b4f9c86f21bb5b93dc46b841dcae693a58335295ad99b15b0a2819f21d2e8",
    "5544bc98fa2df8163f09fd92b77e9b1371a34713f30d21f1fb83b5ad5932ee8d", "aa24ca0e3eff16d029a6d3dec52a8c93df89c404976c3180bb29754704d30eca",
    "f914e33af0585a04117c2249bca7f9f3ee020bea6587c481d2d2896f3d773f2e", "1e781a65e238c1b42aef37366cb2fe502722fa7e34b200633a5913a870ec776c",
    "2408e1b71638d388df8b480459bbfefdb4246e4302848c1bc4856251fa9ab733", "839efdaa462d2605f6b6874a65f73fdc122eafb0429b7b80ca9129019a4cf440",
    "8e4ccbabf629aefa6e6aaf9c6d79a571a84cef7912a01db77342d3de872f10b0", "94edd4354f1da14029e0b1b34401f3aa8515c5716aa5f3797e0eafd49687224d",
    "d398d0514745fd6005c7f9259873284e2484fa27940929df0494a62f75e7d861", "63d62001f2f20ad0fc7f71ac2a4eacddd5a6be52e3060a0d620b8cc9a80ac57f",
    "48f512c7a9b120532655b93a10e06a9548122f8579795d3e90f0d212ca070b87", "a39b9afc02573e06e3b78f503bbbc5026b4bc73bc9b9b81b5e0e14d5c89a8c26",
    "608967953c573f614803a90a4c47bd6a954e8ec7b212fa941696d02482986fad", "80d6599ef3d15337d67fcc3ffd4a0034ccac0d73ca8ec1e9d2631ee71868fb17",
    "9950e6af7905e403be4e3dbda0f7c748cb1046f7eaf7b923056b2935c98e9b89", "052e83b5168f457ff2513439a6a858d83b383ac19a0217797cf58350d5154a06",
    "0d3c4501a5d0d9a5bbd78b627001aed9e4568d0b504a78d26bef48081934ad65", "c9cd483038a6c4ba8150420062027cad3efab5142b654455d371a85d12186311",
    "4fb0a817b95dd343d4774b60909072756c6f1757f516bc33785fa9b49a17679c", "6af5acd6b384a59951a6f44db82ad3e66e1c718b1c1c4c3b5232c4c76caf1e00",
    "a42e2bf3421f486149ca9830f8e5198b2b63704c34b03ba95443daec7026b4f6", "c34d198cc4e525b406b6779910879725eaa794fb8d77c484998fbc2c5b978017",
    "30de79559bdc94fa2bf77c60cd7576818b332e16758be1512f2d9c31eea24d21", "ce55eeb4fe8e2f68a5fe5c54c62ec217059c3f261b9eabfaa87af7773a8c09d8",
    "45bb0854657d0bf25459d4bdef984345ddb3ba5958a56b4ba0c50ae140f18bb4", "8de97aba46a40df3546b43745cf891ca7d861d9b6f8e9ba082099e93669350b5",
    "3947ae68bf4285af27fe7fd1ffcd967b80e2a36adec89af44c9a08500a165350", "2cb7794d49aea6a2b4bf61048648b843b216f035a4e45eea29b28de6ed016d2e",
    "ae18f00d679a53547abfe310e7970c4c09736169c3988ee8a3745f54f526535a", "99fec621e27634900bdd3e96f227d49a79c713ad83661f4d1936a5343e46a51e",
    "b66602c82840d589b514ed8839d15b028875516b43448094cf990e3d0198d1a1", "e297d3a3e2d5c14779edf940fb7a411cd52eab75b9fb655870a798a0dac88b19",
    "dbf8890e42c150fed8571e08052af34eaae3f210f5a375ac3e9df43ac328f168", "a19a4dcadc85febad028aeafbbd111ae3f4511d48282eaf8d9632dc0f67086c0",
    "aca4c9c167fce23f27595de4f9b5495f8ce38107c4ef5056159d2f765f64e222", "6768d965d17f7fca3c7fa146c6f92482f74b4cf7b59022ae79102612c0a4021f",
    "256c694a4a4910ee134d13650733b0446c6d6edd3ca6025006e2b761329837dc", "99db936a395459f254473b07608f49abeadf6894aaea107b81ee53530596d9bd",
    "fe16deb0b77bb4e8c06272fb5117dccfe76b151129cd0f2632bbb7f48bd656b5", "7fb44c2efce7450419ea54b228b1209d22e1486c6e37e3857ca2d2bf7bde33f9",
    "88e9efc7d6fbf2848ce14e00ec3f7ff3cdd8b7f7cbe3620466e04cbec6dbba63", "e37bdf02d2b912e6560e4c0ec47ed658023aae8884a8cb61e9ae999c175d68c0",
    "22d5c66c96cdffd28e3bfba87d2a73d09fd74c35c93d4b11fe4347e9554bc2cf", "e0fd50fb6710fcbd4cccf1b507f5c56376f8d3120a4118934da79d8335d0fabc",
    "1476d021f786cd4a442ef51423eed2bf8be2596c8f9ae1f1b83c296c82898374", "2f0e2f2772cc80e2fc25abd27a4da7c51d0fa7bd5863efe96abe44b962f14995",
    "fd32edf7fe48256edfbf5a5b390fce890069be4988099365b66a508f462380f5", "6e145ee761bb8385739e9a8e481876c4fd935995860cfd32fde6e9aef9d98055",
    "c3cedc65c2ed30c2ca8cb11036c903c52b4c3c388fd750d66b4653282ea235a8", "653b74ea9b99c4801cfd0c466641a675e1ec98975c1f103ff2c4e533487265ac",
    "ad806621a9132909aaf4eb92b6e5fb667cf958f0a00b6aae13b2f7afbfc5f70d", "0a3bf3ce86622810a91062d9fa24fc564aa385bf9b97f22dc01c0ccaaa266a8b",
    "617fb37ba6552618e3be9d80b1d9d2db195fa46b3400a802f679a69bcf842aa6", "c8edd12f3062e0ee114340cfa9366dc211a1e54c8e036b426963fec15cf5f02a",
    "67901e916527b745a96868f077cfd94191400207eb44b40294a4fe704e057c08", "a6b9ade26e8cb3dd7b4c1cec99843565e5e7b6256121c344d49bf6ef8c00b189",
    "ed8fdda5edf65ba49636f1fc853ebe76d98b4be7fb89284b269f447521bc3b49", "94824c0d584e52856557f4f265464c639b7b1378ee062244f4d7df818910fc69",
    "9db0f4b6cdf100f0adc50b5b0dd8a3bae0656990cb566acdbc001befba4c4d89", "bed59e4c8cab92db87bc5bb1cb637649c4220b9dadbac3e19264288d5e86fc0a",
    "2780ea32a60ad4a2129637bc6cc24be7008b72b01dfc704bcc4fbe206841440f", "30fdf0dce9528374b6511c738143a260a3e0ca5f6deeb0b573d3b9bd7c65cb68",
    "f50928fec750f905a93338eda0f9e0c28fff245458f7109267f5557e66b25ad5", "d68feec11980818ae22c039262bf046bbedbc1c4697274396edb2d82d062d395",
    "9bc6ed78a5f14fe1143c37ba19a5d3fce8e11747c71b211ca353ea8c1728cc08", "2a786a8cebc7da6e3f188a7784250571f74fead5de560a192dd86ed5ab494448",
    "461db3e0a0c79e538926caf54cf3741499d57318b7d0766b075843c9617095c0", "330fa169614c9cb8025e2fec366361f8758d09e2465604c2e6d221411c9f289f",
    "8ea6bc50b06e6243885f78e1fb66b6906a1b96d4eb98b14eee898b86c03fbb5d", "79c4d7745a2dac799002d924738df0d483767674ba8455f941a787bbff7e7b2b",
    "ef6c9a62e8a2a602fa05937022dbee37864a77279e01ca701ab1b4c85ad65bcc", "05145e1dd0bfd3ed01e7645bca3d812d078f5754e6ef6565dac03d8cc8e057c4",
    "1c59da8322c61982174ed8c98af3c92786fd9cee5322127f8f7864a6530f1d02", "bf0708bd4750b0cdcb608523eb49c4ccfc12547a9e1929eb1c3a31a4e194f2fd",
    "ced4d6a3d58a1b6ed3bb19235589424535c1183299c104e819d057c23e668a0d", "15def8431790f3b7a98e320387ca28d48736b42935c40597578d28dc3350e2f4",
    "6a4701a045a6d26a21d6022e6418adb33a6653d0a4e62caf95a877674ec3e313", "6adda0dd1d0e22440891290f7b546ea4fd305fedac43f2ae0e9bb38036b84d73",
    "af6f472637b235ee20940ba1e82f26c2fdb1e42bed25e74ceb36c0ee3551cae5", "6207faf9565f99182affdd10ecfaba547284f5e980e5af47e0c75e6aaf8e68d2",
    "5fbd72453f136d76193132be27c31a539ce0eb140685d10ed166fbaaf31ff728", "b85ce6ba1cd9a4bb6f98d351d328047aa8ae713f8fc5560bd471528a067d3e20",
    "0dbe5f2dcea41b953250d768453c20e1ee100b75ef91d35bc7efd62dcd5befdd", "e20cd544f6ff59b3611658887268149bddb279b0d2ae216a56fdbe4f832ca8bd",
    "4b292afce552908f3dae638c7b9e36fd0017a4c47b8d03492de42380496b35d2", "f76867bd8a9edaf72053bae9c4088145159b4b1123405757e2dee9c3fbde393a",
    "2908cf3eb73da21f175b69ee75fcb905f69a5b08b052b2dadb99c286f82ab23f", "938fe1d69073a730e60903e9b8250f0206ed0ff3da1c2e88482490a367cebf55",
    "7dbc7ab07018654ff3a27b7cc1ead78f065296da026066003899f35dd3cd0be5", "9593d449d7dac37ded3a62cd21818fe4f18df73e26fb2f5fc4112ae1aa92a9f8",
    "c833ce97e89c39443eb98a723068907ce7ce9b19d140a6613b529db31e872afc", "0f7b9f1ba9d0fe6256e7c59029ce5aab54b37315b0b8fc4603de4d91151f2824",
    "731106abd84b0981e6ac4bf046340f1e1f0499e557c8416226d574f88f29496a", "00f04d1ac19df974da1ebbca6ce4c991e3ba687a95154d7fd5dbff2e680d2c1f",
    "ee3b8294ba9a095f17cefaa4cfc0df768c0bcf2e9745987b2e36b7c8ab81f958", "942f70feae1b12b3b464ac4c1672d33ce7ba8dc69be6b5fc262d8cc3dddab292",
    "0c1055adab010c05aa02fc9c73e05145f99d08c9724b746ccd6a996b7d4f5d17", "4cdcc62e2e327c0a73d0d96005e4046e067b0fdbffe8cf64c5d5c5765f80b4ec",
    "b6f767e7a3793adf834507dcfee27dfcbcc4b128d3f18611d83c093e752e2703", "db7c2afe9fc6f47e777bda3b5fe29947dbbd9a2c907d2879ec8da58d25aaa683",
    "eb867390908c85247ed1c6ac3d7e8819f02758729e58dc1d783be69a129c865c", "5ba59ae6824f221068c9a069d5f3b643c748698d101dfbc0546d1d6b64c62594",
    "0dbecade90e702465a9ddfccf7f70d48009c6bf5025402a4e8c8a6cd0e81324a", "44cb55e3856d07cce112f5ab0c8d5ff8dfcd132c269a6fdd1f599d48483c9f14",
    "2d4f1c2260823314a034af3fdf12471de2e1702b5bed431154de8097cf2061b9", "24fb822e51b25e64c6a0bc87c7a22f1c9ed3699285123d65c5f588148d5a4211",
    "e0658327912b7a7bf4c4c2614d611f85e9120bfba2893cffbb6802db54b06f8f", "604fcd66ed796b4478cd0bf4ca02631d76a9cdb03eeb7b3f9e3107f3ece80ae4",
    "d0d57a8520d00f492f511648b96ae98f2beebe6736a17e0614cf7e88bcb5eb28", "295746428581f3512c4a7d0422e5ca7949be8698a384609fb70ec81e833355b8",
    "5595421401838dec73110288ed74191dcf284af313e64e66cdda33e197ae0c81", "408c90026535c8f6fcc8e43fbd42cd4ef6103bfe698fd40e752612567142518b",
    "6675ce5ec2cb0c297d5f4a19aa4685134150d2855db054146788328e599e6840", "07ba65c7325d59d71793c02f7705f94b2c21f25a6522029cb5ce1a5b891dda1e",
    "cef92144487fec0de4b040716f34822bfb4330a17788a3e03457f69ba62f7496", "1795f4739ece1b9dff464e229c058738c4e46c4231015d3358f443706c273264",
    "d8b5f6f1c2fc3d2023f1515688a233518755842f50613cc5bf3538b07297f482", "ffff1d306e24e7902680b51f9e7fbc1020c6f74d2cdf087a5c363e79c0c7fb5c",
    "b8a8a3c19473b2f53c1af079b25225a16575a41970d86320304181e73a4db019", "fc81ed1a47bb86b1bcbb2481d6344c160e564d5e83e8db7e95f860003e302b2a",
    "93f5d5113337cd3b8be03da8fd8a60ca01c7d1195f75b1de1a0f40c73608fadf", "89e860442cd431e672c3c756c1c2c47b010a5fc26dc47a8c6323cf7e370aadd3",
    "8172287288914c934870fd021ad46af2b6f1fd05fa596ac7e92fa00f954ec3de", "e0bf39fe717fd59df4d9a5e6a6260aeb7ce6f0ef7bf846c58c56baef6c072f4c",
    "b2c4ef936db4ed2efa98fae30710513b4911c5f73d7e9098124a45e824486c4e", "c2d013c4f6f26d79d07d445c86cd4b66531d00aca067c24b339da1364cf1b4a7",
    "787caea1ad0e5a3c53260685f5ff91d3422cb5c985bb99769c1fce0f13fe2803", "934f357409387ee662d426b77bac828f763f31689ac7ff573094a309644aaeb7",
    "fe2046ddce43915f0cd641f3bfbf2da7ae9e7fa658a8878589c67ecf97aab4a2", "2b28e486d9a04aef2275ddf050491168bde257b3a7ed170ec77d9d5536c806bf",
    "c64d3caad6409c75f7c3c8106e923d2f6ff7300c51a417146350706a500936b2", "173a466f3fd3047e90f091d67a5180a2b972483dd96f17e94f68c6ef2fddf9ca",
    "edf42bba9bf8025b900bd15ad0c52aac969d374f99cbb7d1905bb23ad5c3a8cc", "9fb14522b79ecab247b70b6d2ed87737f00b2ef83c4f433698644b15db5e2cc4"
  ];
  const testCodes = new Set();
  const demo = /[?&]ukazka=/.test(location.search);
  const skip = () => demo || window.__g2NoGate === true || !(window.crypto && crypto.subtle);
  const byId = id => document.getElementById(id);
  const V5 = () => window.GugubooV5;
  const store = {
    get: key => { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set: (key, value) => { try { localStorage.setItem(key, value); } catch (_) { /* nič */ } },
    del: key => { try { localStorage.removeItem(key); } catch (_) { /* nič */ } }
  };
  const enc = new TextEncoder();
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function pbkdf2(text, saltBytes, iterations = ITER) {
    const key = await crypto.subtle.importKey("raw", enc.encode(text), "PBKDF2", false, ["deriveBits"]);
    return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: saltBytes, iterations }, key, 256);
  }
  const normCode = code => String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  async function codeHash(code) { return hex(await pbkdf2(normCode(code), enc.encode(CODE_SALT))); }
  // Master 4.6: číslo kódu (1–32 = ručné kódy u Sama a Mateja, 33–232 = automaticky schválené prihlášky z webu (Master 4.6.5); 0 = skúšobný kód testov; -1 = neznámy) – pošle sa len so spätnou väzbou.
  async function codeNum(code) {
    const n = normCode(code);
    if (n.length < 6) return -1;
    if (testCodes.has(n)) return 0;
    return CODE_HASHES.indexOf(await codeHash(n)) + 1 || -1;
  }
  const codeNumber = () => { try { return JSON.parse(store.get(KEY_BETA) || "null")?.n || ""; } catch (_) { return ""; } };
  async function pinSave(pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    store.set(KEY_PIN, JSON.stringify({ v: 1, it: ITER, salt: b64(salt), hash: b64(await pbkdf2(pin, salt)) }));
  }
  async function pinOk(pin) {
    try {
      const saved = JSON.parse(store.get(KEY_PIN) || "null");
      if (!saved) return false;
      return b64(await pbkdf2(pin, unb64(saved.salt), saved.it || ITER)) === saved.hash;
    } catch (_) { return false; }
  }
  const hasPin = () => Boolean(store.get(KEY_PIN));
  const betaOk = () => Boolean(store.get(KEY_BETA));
  const onboarded = () => typeof state !== "undefined" && state.onboarded === true;

  // ——— Okno (celá obrazovka) ———
  let mode = "", entry = "", first = "", fails = 0, waitUntil = 0, busy = false, hiddenAt = 0;
  function el() {
    let root = byId("g2Gate");
    if (!root) {
      root = document.createElement("div");
      root.id = "g2Gate";
      root.className = "g2-gate";
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-modal", "true");
      root.setAttribute("aria-labelledby", "g2GateTitle");
      document.body.appendChild(root);
      root.addEventListener("click", onClick);
      root.addEventListener("submit", onSubmit);
      document.addEventListener("keydown", onKey, true);
    }
    return root;
  }
  // Master 4.6.1 (kontrola webu V1): na iPhone má appka na ploche vlastné úložisko – kód zadaný v Safari by v nej nebol.
  const iosBrowser = () => (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) &&
    !navigator.standalone && !window.matchMedia?.("(display-mode: standalone)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const TEXT = {
    code: ["Guguboo je zatiaľ v testovaní", "Zadaj pozývací kód, ktorý ti poslal tím Guguboo."],
    // Master 4.6.1 (kontrola webu): PIN appku zamyká, údaje zatiaľ nešifruje – bez „v bezpečí“; PIN sa nedá obnoviť (vopred, nie až pri zabudnutí).
    "pin-set": ["Nastav si PIN", "4 číslice. Appka sa nimi bude otvárať. Vyber si také, ktoré si zapamätáš – PIN sa nedá obnoviť."],
    "pin-confirm": ["Zopakuj PIN", "Ešte raz tie isté 4 číslice."],
    "pin-enter": ["Zadaj PIN", ""],
    "pin-old": ["Zadaj doterajší PIN", "Potom si nastavíš nový."]
  };
  function render(message, typed) {
    const root = el(), [title, sub] = TEXT[mode];
    const isCode = mode === "code";
    root.innerHTML = "<div class='g2-gate-card'>" +
      "<div class='g2-gate-logo' aria-hidden='true'>" + (window.GugubooV5?.icon ? window.GugubooV5.icon("lock") : "") + "</div>" +
      "<h1 id='g2GateTitle' tabindex='-1'>" + esc(title) + "</h1>" + (sub ? "<p class='g2-gate-sub'>" + esc(sub) + "</p>" : "") +
      (isCode
        ? (iosBrowser() ? "<p class='g2-gate-tip'>Na iPhone si Guguboo najprv pridaj na plochu: Zdieľať (štvorček so šípkou, v novšom Safari pod ⋯) → Pridať na plochu. Kód zadaj až v appke otvorenej z plochy.</p>" : "") +
          "<form class='g2-gate-code' data-g2gate-form><label for='g2GateCode'>Pozývací kód</label><input id='g2GateCode' autocomplete='off' autocapitalize='characters' spellcheck='false' maxlength='14' placeholder='napr. K7MP-3QXA' value='" + esc(typed || "") + "'>" +
          /* Master 4.6.3: chyba hneď pod poľom (inak ju na telefóne zakryje klávesnica) */ "<p class='g2-gate-msg' role='alert'>" + esc(message || "") + "</p><button class='g2-gate-btn' type='submit'>Pokračovať</button></form>" +
          "<p class='g2-gate-note'>Kód dostaneš e-mailom po prihlásení na testovanie.</p><p class='g2-gate-note'>" + esc(window.GUGUBOO_V2_VERSION || "") + "</p>"
        : "<div class='g2-gate-dots' aria-hidden='true'>" + [0, 1, 2, 3].map(i => "<span class='" + (i < entry.length ? "on" : "") + "'></span>").join("") + "</div>" +
          "<p class='g2-gate-sr' aria-live='polite'>" + entry.length + " zo 4</p>" +
          "<div class='g2-gate-keys'>" + ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map(k => k === "" ? "<span></span>" :
            "<button type='button' class='g2-gate-key" + (k === "del" ? " del" : "") + "' data-g2gate-key='" + k + "' aria-label='" + (k === "del" ? "Zmazať" : k) + "'>" + (k === "del" ? (window.GugubooV5?.glyph ? window.GugubooV5.glyph("chevronLeft") : "‹") : k) + "</button>").join("") + "</div>") +
      (isCode ? "" : "<p class='g2-gate-msg' role='alert'>" + esc(message || "") + "</p>") +
      (mode === "pin-enter" ? "<button type='button' class='g2-gate-link' data-g2gate-forgot>Nepamätám si PIN</button>" : "") +
      (mode === "pin-old" ? "<button type='button' class='g2-gate-link' data-g2gate-cancel>Zrušiť</button>" : "") +
      "</div>";
    // Master 4.6.3: pri chybe kódu bez fokusu na pole – klávesnica sa zavrie a hlásenie je vidno
    if (isCode && message) { document.activeElement?.blur?.(); return; }
    setTimeout(() => (isCode ? byId("g2GateCode") : byId("g2GateTitle"))?.focus({ preventScroll: true }), 40);
  }
  function show(next, message) {
    mode = next; entry = "";
    document.documentElement.classList.add("g2-locked");
    el().classList.add("on");
    render(message);
  }
  function hide() {
    mode = ""; entry = ""; first = "";
    byId("g2Gate")?.classList.remove("on");
    document.documentElement.classList.remove("g2-locked");
  }
  // Kroky: kód → (úvod) → nastaviť PIN → zamknúť
  function decide() {
    if (skip()) { document.documentElement.classList.remove("g2-locked"); return; }
    if (!betaOk()) return show("code");
    if (!onboarded()) return hide(); // úvod – PIN až po ňom (afterIntro)
    if (!hasPin()) return show("pin-set");
    return show("pin-enter");
  }
  async function onSubmit(event) {
    if (!event.target.closest("[data-g2gate-form]")) return;
    event.preventDefault();
    if (busy) return;
    const code = byId("g2GateCode")?.value || "";
    busy = true;
    const num = await codeNum(code).catch(() => -1);
    busy = false;
    if (num < 0) return render("Tento kód nepoznáme. Skontroluj ho, prosím. Ak nepomôže, odpíš na e-mail, v ktorom ti prišiel.", code) /* Master 4.6.1 (kontrola webu S5) */;
    store.set(KEY_BETA, JSON.stringify(Object.assign({ ok: true, at: new Date().toISOString() }, num ? { n: num } : {})));
    decide();
  }
  async function digit(k) {
    if (busy || !mode || mode === "code") return;
    if (Date.now() < waitUntil) return render("Skús to znova o " + Math.ceil((waitUntil - Date.now()) / 1000) + " s.");
    if (k === "del") { entry = entry.slice(0, -1); return render(); }
    if (entry.length >= 4) return;
    entry += k;
    render();
    if (entry.length < 4) return;
    const pin = entry;
    busy = true;
    try {
      if (mode === "pin-set") { first = pin; mode = "pin-confirm"; entry = ""; return render(); }
      if (mode === "pin-confirm") {
        if (pin !== first) { first = ""; mode = "pin-set"; entry = ""; return render("PIN-y sa nezhodujú. Skús to znova."); }
        await pinSave(pin);
        hide();
        return V5()?.announce?.("PIN je nastavený.");
      }
      const ok = await pinOk(pin);
      if (!ok) {
        fails += 1;
        entry = "";
        if (fails >= 5) { waitUntil = Date.now() + 30000; fails = 0; return render("Skús to znova o 30 s."); }
        return render("Nesprávny PIN.");
      }
      fails = 0;
      if (mode === "pin-old") { mode = "pin-set"; entry = ""; return render(); }
      hide();
    } finally { busy = false; }
  }
  async function forgot() {
    const ask = window.G2Confirm?.ask;
    if (!ask) return;
    const ok = await ask({ title: "Vymazať údaje a začať odznova?", text: "PIN sa nedá obnoviť. Údaje v tomto telefóne sa vymažú – potom ich môžeš vrátiť zo zálohy.", ok: "Vymazať a začať odznova", danger: true });
    if (!ok) return;
    try { await window.G2Media?.clearAll?.(); } catch (_) { /* nič */ }
    try { Object.keys(localStorage).filter(key => key.startsWith("guguboo-m-") && key !== KEY_BETA).forEach(key => localStorage.removeItem(key)); } catch (_) { /* nič */ }
    try { Object.keys(sessionStorage).filter(key => key.startsWith("guguboo-m-")).forEach(key => sessionStorage.removeItem(key)); } catch (_) { /* nič */ }
    window.location.reload();
  }
  function onClick(event) {
    const key = event.target.closest("[data-g2gate-key]");
    if (key) return digit(key.dataset.g2gateKey);
    if (event.target.closest("[data-g2gate-forgot]")) return forgot();
    if (event.target.closest("[data-g2gate-cancel]")) return hide();
  }
  function onKey(event) {
    if (!mode || mode === "code") return;
    if (/^[0-9]$/.test(event.key)) { event.preventDefault(); event.stopImmediatePropagation(); digit(event.key); }
    else if (event.key === "Backspace") { event.preventDefault(); event.stopImmediatePropagation(); digit("del"); }
    else if (event.key === "Escape" && mode !== "pin-old") { event.preventDefault(); event.stopImmediatePropagation(); } // zámok sa nedá zavrieť
  }
  // Zamknúť po 5 minútach na pozadí
  document.addEventListener("visibilitychange", () => {
    if (skip()) return;
    if (document.visibilityState === "hidden") { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > LOCK_AFTER && hasPin() && !mode) show("pin-enter");
    hiddenAt = 0;
  });

  window.G2Pin = {
    afterIntro: () => { if (!skip() && !hasPin()) show("pin-set"); },
    change: () => { if (!skip() && hasPin()) show("pin-old"); },
    lock: () => { if (!skip() && hasPin()) show("pin-enter"); },
    hasPin, betaOk, codeHash, codeNumber, KEY_BETA, KEY_PIN,
    // len pre test.html (window.__g2NoGate): skúšobný kód a spustenie krokov bez obídenia
    test: { addCode: code => testCodes.add(normCode(code)), run: () => { window.__g2NoGate = false; decide(); }, state: () => mode, digit, submitCode: async code => { byId("g2GateCode").value = code; await onSubmit({ target: byId("g2Gate").querySelector("[data-g2gate-form]"), preventDefault() {} }); } }
  };
  decide();
})();
