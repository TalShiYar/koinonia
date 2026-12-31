$( logica.mm: excerpt of set.mm (github.com/metamath/set.mm, branch develop, commit 62ea0aa21811, 2026-12-31), from the start up to just before ax-ext. Comments were removed except the marker (New usage is discouraged.). set.mm is public domain (CC0). $)
 
 $c ( $. 
 $c ) $. 
 $c -> $. 
 $c -. $. 
 $c wff $. 
 $c |- $. 
 $c & $. 
 $c => $. 
 $v ph $. 
 $v ps $. 
 $v ch $. 
 $v th $. 
 $v ta $. 
 $v et $. 
 $v ze $. 
 $v si $. 
 $v rh $. 
 $v mu $. 
 $v la $. 
 $v ka $. 
 wph $f wff ph $.
 wps $f wff ps $.
 wch $f wff ch $.
 wth $f wff th $.
 wta $f wff ta $.
 wet $f wff et $.
 wze $f wff ze $.
 wsi $f wff si $.
 wrh $f wff rh $.
 wmu $f wff mu $.
 wla $f wff la $.
 wka $f wff ka $.
 ${
 idi.1 $e |- ph $.
 $( (New usage is discouraged.) $) 
 idi $p |- ph $=
 ( ) B $.
 $}
 ${
 a1ii.1 $e |- ph $.
 a1ii.2 $e |- ps $.
 $( (New usage is discouraged.) $) 
 a1ii $p |- ph $=
 ( ) C $.
 $}
 wn $a wff -. ph $.
 wi $a wff ( ph -> ps ) $.
 ${
 min $e |- ph $.
 maj $e |- ( ph -> ps ) $.
 ax-mp $a |- ps $.
 $}
 ax-1 $a |- ( ph -> ( ps -> ph ) ) $.
 ax-2 $a |- ( ( ph -> ( ps -> ch ) ) -> ( ( ph -> ps ) -> ( ph -> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 ax-3 $a |- ( ( -. ph -> -. ps ) -> ( ps -> ph ) ) $.
 ${
 mp2.1 $e |- ph $.
 mp2.2 $e |- ps $.
 mp2.3 $e |- ( ph -> ( ps -> ch ) ) $.
 mp2 $p |- ch $=
 ( wi ax-mp ) BCEABCGDFHH $.
 $}
 ${
 mp2b.1 $e |- ph $.
 mp2b.2 $e |- ( ph -> ps ) $.
 mp2b.3 $e |- ( ps -> ch ) $.
 mp2b $p |- ch $=
 ( ax-mp ) BCABDEGFG $.
 $}
 ${
 a1i.1 $e |- ph $.
 a1i $p |- ( ps -> ph ) $=
 ( wi ax-1 ax-mp ) ABADCABEF $.
 $}
 ${
 2a1i.1 $e |- ph $.
 2a1i $p |- ( ps -> ( ch -> ph ) ) $=
 ( wi a1i ) CAEBACDFF $.
 $}
 ax1w $p |- ( ph -> ( ps -> ( ch -> ps ) ) ) $=
 ( wi ax-1 a1i ) BCBDDABCEF $.
 ${
 mp1i.1 $e |- ph $.
 mp1i.2 $e |- ( ph -> ps ) $.
 mp1i $p |- ( ch -> ps ) $=
 ( ax-mp a1i ) BCABDEFG $.
 $}
 ${
 a2i.1 $e |- ( ph -> ( ps -> ch ) ) $.
 a2i $p |- ( ( ph -> ps ) -> ( ph -> ch ) ) $=
 ( wi ax-2 ax-mp ) ABCEEABEACEEDABCFG $.
 $}
 ${
 mpd.1 $e |- ( ph -> ps ) $.
 mpd.2 $e |- ( ph -> ( ps -> ch ) ) $.
 mpd $p |- ( ph -> ch ) $=
 ( wi a2i ax-mp ) ABFACFDABCEGH $.
 $}
 ${
 imim2i.1 $e |- ( ph -> ps ) $.
 imim2i $p |- ( ( ch -> ph ) -> ( ch -> ps ) ) $=
 ( wi a1i a2i ) CABABECDFG $.
 $}
 ${
 syl.1 $e |- ( ph -> ps ) $.
 syl.2 $e |- ( ps -> ch ) $.
 syl $p |- ( ph -> ch ) $=
 ( wi a1i mpd ) ABCDBCFAEGH $.
 $}
 ${
 3syl.1 $e |- ( ph -> ps ) $.
 3syl.2 $e |- ( ps -> ch ) $.
 3syl.3 $e |- ( ch -> th ) $.
 3syl $p |- ( ph -> th ) $=
 ( syl ) ACDABCEFHGH $.
 $}
 ${
 4syl.1 $e |- ( ph -> ps ) $.
 4syl.2 $e |- ( ps -> ch ) $.
 4syl.3 $e |- ( ch -> th ) $.
 4syl.4 $e |- ( th -> ta ) $.
 $( (New usage is discouraged.) $) 
 4syl $p |- ( ph -> ta ) $=
 ( 3syl syl ) ADEABCDFGHJIK $.
 $}
 ${
 mpi.1 $e |- ps $.
 mpi.2 $e |- ( ph -> ( ps -> ch ) ) $.
 mpi $p |- ( ph -> ch ) $=
 ( a1i mpd ) ABCBADFEG $.
 $}
 ${
 mpisyl.1 $e |- ( ph -> ps ) $.
 mpisyl.2 $e |- ch $.
 mpisyl.3 $e |- ( ps -> ( ch -> th ) ) $.
 mpisyl $p |- ( ph -> th ) $=
 ( mpi syl ) ABDEBCDFGHI $.
 $}
 id $p |- ( ph -> ph ) $=
 ( wi ax-1 mpd ) AAABZAAACAECD $.
 $( (New usage is discouraged.) $) 
 idALT $p |- ( ph -> ph ) $=
 ( wi ax-1 ax-2 ax-mp ) AAABZBZFAACAFABBGFBAFCAFADEE $.
 idd $p |- ( ph -> ( ps -> ps ) ) $=
 ( wi id a1i ) BBCABDE $.
 ${
 a1d.1 $e |- ( ph -> ps ) $.
 a1d $p |- ( ph -> ( ch -> ps ) ) $=
 ( wi ax-1 syl ) ABCBEDBCFG $.
 $}
 ${
 2a1d.1 $e |- ( ph -> ps ) $.
 2a1d $p |- ( ph -> ( ch -> ( th -> ps ) ) ) $=
 ( wi a1d ) ADBFCABDEGG $.
 $}
 ${
 a1i13.1 $e |- ( ps -> th ) $.
 a1i13 $p |- ( ph -> ( ps -> ( ch -> th ) ) ) $=
 ( wi a1d a1i ) BCDFFABDCEGH $.
 $}
 2a1 $p |- ( ph -> ( ps -> ( ch -> ph ) ) ) $=
 ( id 2a1d ) AABCADE $.
 ${
 a2d.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 a2d $p |- ( ph -> ( ( ps -> ch ) -> ( ps -> th ) ) ) $=
 ( wi ax-2 syl ) ABCDFFBCFBDFFEBCDGH $.
 $}
 ${
 sylcom.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sylcom.2 $e |- ( ps -> ( ch -> th ) ) $.
 sylcom $p |- ( ph -> ( ps -> th ) ) $=
 ( wi a2i syl ) ABCGBDGEBCDFHI $.
 $}
 ${
 syl5com.1 $e |- ( ph -> ps ) $.
 syl5com.2 $e |- ( ch -> ( ps -> th ) ) $.
 syl5com $p |- ( ph -> ( ch -> th ) ) $=
 ( a1d sylcom ) ACBDABCEGFH $.
 $}
 ${
 com12.1 $e |- ( ph -> ( ps -> ch ) ) $.
 com12 $p |- ( ps -> ( ph -> ch ) ) $=
 ( id syl5com ) BBACBEDF $.
 $}
 ${
 syl11.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl11.2 $e |- ( th -> ph ) $.
 syl11 $p |- ( ps -> ( th -> ch ) ) $=
 ( wi syl com12 ) DBCDABCGFEHI $.
 $}
 ${
 syl5.1 $e |- ( ph -> ps ) $.
 syl5.2 $e |- ( ch -> ( ps -> th ) ) $.
 syl5 $p |- ( ch -> ( ph -> th ) ) $=
 ( syl5com com12 ) ACDABCDEFGH $.
 $}
 ${
 syl6.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl6.2 $e |- ( ch -> th ) $.
 syl6 $p |- ( ph -> ( ps -> th ) ) $=
 ( wi a1i sylcom ) ABCDECDGBFHI $.
 $}
 ${
 syl56.1 $e |- ( ph -> ps ) $.
 syl56.2 $e |- ( ch -> ( ps -> th ) ) $.
 syl56.3 $e |- ( th -> ta ) $.
 syl56 $p |- ( ch -> ( ph -> ta ) ) $=
 ( syl6 syl5 ) ABCEFCBDEGHIJ $.
 $}
 ${
 syl6com.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl6com.2 $e |- ( ch -> th ) $.
 syl6com $p |- ( ps -> ( ph -> th ) ) $=
 ( syl6 com12 ) ABDABCDEFGH $.
 $}
 ${
 mpcom.1 $e |- ( ps -> ph ) $.
 mpcom.2 $e |- ( ph -> ( ps -> ch ) ) $.
 mpcom $p |- ( ps -> ch ) $=
 ( com12 mpd ) BACDABCEFG $.
 $}
 ${
 syli.1 $e |- ( ps -> ( ph -> ch ) ) $.
 syli.2 $e |- ( ch -> ( ph -> th ) ) $.
 syli $p |- ( ps -> ( ph -> th ) ) $=
 ( com12 sylcom ) BACDECADFGH $.
 $}
 ${
 syl2im.1 $e |- ( ph -> ps ) $.
 syl2im.2 $e |- ( ch -> th ) $.
 syl2im.3 $e |- ( ps -> ( th -> ta ) ) $.
 syl2im $p |- ( ph -> ( ch -> ta ) ) $=
 ( wi syl5 syl ) ABCEIFCDBEGHJK $.
 syl2imc $p |- ( ch -> ( ph -> ta ) ) $=
 ( syl2im com12 ) ACEABCDEFGHIJ $.
 $}
 pm2.27 $p |- ( ph -> ( ( ph -> ps ) -> ps ) ) $=
 ( wi id com12 ) ABCZABFDE $.
 ${
 mpdd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 mpdd.2 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 mpdd $p |- ( ph -> ( ps -> th ) ) $=
 ( wi a2d mpd ) ABCGBDGEABCDFHI $.
 $}
 ${
 mpid.1 $e |- ( ph -> ch ) $.
 mpid.2 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 mpid $p |- ( ph -> ( ps -> th ) ) $=
 ( a1d mpdd ) ABCDACBEGFH $.
 $}
 ${
 mpdi.1 $e |- ( ps -> ch ) $.
 mpdi.2 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 mpdi $p |- ( ph -> ( ps -> th ) ) $=
 ( wi a1i mpdd ) ABCDBCGAEHFI $.
 $}
 ${
 mpii.1 $e |- ch $.
 mpii.2 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 mpii $p |- ( ph -> ( ps -> th ) ) $=
 ( a1i mpdi ) ABCDCBEGFH $.
 $}
 ${
 syld.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syld.2 $e |- ( ph -> ( ch -> th ) ) $.
 syld $p |- ( ph -> ( ps -> th ) ) $=
 ( wi a1d mpdd ) ABCDEACDGBFHI $.
 syldc $p |- ( ps -> ( ph -> th ) ) $=
 ( syld com12 ) ABDABCDEFGH $.
 $}
 ${
 mp2d.1 $e |- ( ph -> ps ) $.
 mp2d.2 $e |- ( ph -> ch ) $.
 mp2d.3 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 mp2d $p |- ( ph -> th ) $=
 ( mpid mpd ) ABDEABCDFGHI $.
 $}
 ${
 a1dd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 a1dd $p |- ( ph -> ( ps -> ( th -> ch ) ) ) $=
 ( wi ax-1 syl6 ) ABCDCFECDGH $.
 $}
 ${
 2a1dd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 2a1dd $p |- ( ph -> ( ps -> ( th -> ( ta -> ch ) ) ) ) $=
 ( wi a1dd ) ABECGDABCEFHH $.
 $}
 ${
 pm2.43i.1 $e |- ( ph -> ( ph -> ps ) ) $.
 pm2.43i $p |- ( ph -> ps ) $=
 ( id mpd ) AABADCE $.
 $}
 ${
 pm2.43d.1 $e |- ( ph -> ( ps -> ( ps -> ch ) ) ) $.
 pm2.43d $p |- ( ph -> ( ps -> ch ) ) $=
 ( id mpdi ) ABBCBEDF $.
 $}
 ${
 pm2.43a.1 $e |- ( ps -> ( ph -> ( ps -> ch ) ) ) $.
 pm2.43a $p |- ( ps -> ( ph -> ch ) ) $=
 ( id mpid ) BABCBEDF $.
 $}
 ${
 pm2.43b.1 $e |- ( ps -> ( ph -> ( ps -> ch ) ) ) $.
 pm2.43b $p |- ( ph -> ( ps -> ch ) ) $=
 ( pm2.43a com12 ) BACABCDEF $.
 $}
 pm2.43 $p |- ( ( ph -> ( ph -> ps ) ) -> ( ph -> ps ) ) $=
 ( wi pm2.27 a2i ) AABCBABDE $.
 ${
 imim2d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imim2d $p |- ( ph -> ( ( th -> ps ) -> ( th -> ch ) ) ) $=
 ( wi a1d a2d ) ADBCABCFDEGH $.
 $}
 imim2 $p |- ( ( ph -> ps ) -> ( ( ch -> ph ) -> ( ch -> ps ) ) ) $=
 ( wi id imim2d ) ABDZABCGEF $.
 ${
 embantd.1 $e |- ( ph -> ps ) $.
 embantd.2 $e |- ( ph -> ( ch -> th ) ) $.
 embantd $p |- ( ph -> ( ( ps -> ch ) -> th ) ) $=
 ( wi imim2d mpid ) ABCGBDEACDBFHI $.
 $}
 ${
 3syld.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3syld.2 $e |- ( ph -> ( ch -> th ) ) $.
 3syld.3 $e |- ( ph -> ( th -> ta ) ) $.
 3syld $p |- ( ph -> ( ps -> ta ) ) $=
 ( syld ) ABDEABCDFGIHI $.
 $}
 ${
 sylsyld.1 $e |- ( ph -> ps ) $.
 sylsyld.2 $e |- ( ph -> ( ch -> th ) ) $.
 sylsyld.3 $e |- ( ps -> ( th -> ta ) ) $.
 sylsyld $p |- ( ph -> ( ch -> ta ) ) $=
 ( wi syl syld ) ACDEGABDEIFHJK $.
 $}
 ${
 imim12i.1 $e |- ( ph -> ps ) $.
 imim12i.2 $e |- ( ch -> th ) $.
 imim12i $p |- ( ( ps -> ch ) -> ( ph -> th ) ) $=
 ( wi imim2i syl5 ) ABBCGDECDBFHI $.
 $}
 ${
 imim1i.1 $e |- ( ph -> ps ) $.
 imim1i $p |- ( ( ps -> ch ) -> ( ph -> ch ) ) $=
 ( id imim12i ) ABCCDCEF $.
 $}
 ${
 imim3i.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imim3i $p |- ( ( th -> ph ) -> ( ( th -> ps ) -> ( th -> ch ) ) ) $=
 ( wi imim2i a2d ) DAFDBCABCFDEGH $.
 $}
 ${
 sylc.1 $e |- ( ph -> ps ) $.
 sylc.2 $e |- ( ph -> ch ) $.
 sylc.3 $e |- ( ps -> ( ch -> th ) ) $.
 sylc $p |- ( ph -> th ) $=
 ( syl2im pm2.43i ) ADABACDEFGHI $.
 $}
 ${
 syl3c.1 $e |- ( ph -> ps ) $.
 syl3c.2 $e |- ( ph -> ch ) $.
 syl3c.3 $e |- ( ph -> th ) $.
 syl3c.4 $e |- ( ps -> ( ch -> ( th -> ta ) ) ) $.
 syl3c $p |- ( ph -> ta ) $=
 ( wi sylc mpd ) ADEHABCDEJFGIKL $.
 $}
 ${
 syl6mpi.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl6mpi.2 $e |- th $.
 syl6mpi.3 $e |- ( ch -> ( th -> ta ) ) $.
 syl6mpi $p |- ( ph -> ( ps -> ta ) ) $=
 ( mpi syl6 ) ABCEFCDEGHIJ $.
 $}
 ${
 mpsyl.1 $e |- ph $.
 mpsyl.2 $e |- ( ps -> ch ) $.
 mpsyl.3 $e |- ( ph -> ( ch -> th ) ) $.
 mpsyl $p |- ( ps -> th ) $=
 ( a1i sylc ) BACDABEHFGI $.
 $}
 ${
 mpsylsyld.1 $e |- ph $.
 mpsylsyld.2 $e |- ( ps -> ( ch -> th ) ) $.
 mpsylsyld.3 $e |- ( ph -> ( th -> ta ) ) $.
 mpsylsyld $p |- ( ps -> ( ch -> ta ) ) $=
 ( a1i sylsyld ) BACDEABFIGHJ $.
 $}
 ${
 syl6c.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl6c.2 $e |- ( ph -> ( ps -> th ) ) $.
 syl6c.3 $e |- ( ch -> ( th -> ta ) ) $.
 syl6c $p |- ( ph -> ( ps -> ta ) ) $=
 ( wi syl6 mpdd ) ABDEGABCDEIFHJK $.
 $}
 ${
 syl6ci.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl6ci.2 $e |- ( ph -> th ) $.
 syl6ci.3 $e |- ( ch -> ( th -> ta ) ) $.
 syl6ci $p |- ( ph -> ( ps -> ta ) ) $=
 ( a1d syl6c ) ABCDEFADBGIHJ $.
 $}
 ${
 syldd.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 syldd.2 $e |- ( ph -> ( ps -> ( th -> ta ) ) ) $.
 syldd $p |- ( ph -> ( ps -> ( ch -> ta ) ) ) $=
 ( wi imim2 syl6c ) ABDEHCDHCEHGFDECIJ $.
 $}
 ${
 syl5d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl5d.2 $e |- ( ph -> ( th -> ( ch -> ta ) ) ) $.
 syl5d $p |- ( ph -> ( th -> ( ps -> ta ) ) ) $=
 ( wi a1d syldd ) ADBCEABCHDFIGJ $.
 $}
 ${
 syl7.1 $e |- ( ph -> ps ) $.
 syl7.2 $e |- ( ch -> ( th -> ( ps -> ta ) ) ) $.
 syl7 $p |- ( ch -> ( th -> ( ph -> ta ) ) ) $=
 ( wi a1i syl5d ) CABDEABHCFIGJ $.
 $}
 ${
 syl6d.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 syl6d.2 $e |- ( ph -> ( th -> ta ) ) $.
 syl6d $p |- ( ph -> ( ps -> ( ch -> ta ) ) ) $=
 ( wi a1d syldd ) ABCDEFADEHBGIJ $.
 $}
 ${
 syl8.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 syl8.2 $e |- ( th -> ta ) $.
 syl8 $p |- ( ph -> ( ps -> ( ch -> ta ) ) ) $=
 ( wi a1i syl6d ) ABCDEFDEHAGIJ $.
 $}
 ${
 syl9.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl9.2 $e |- ( th -> ( ch -> ta ) ) $.
 syl9 $p |- ( ph -> ( th -> ( ps -> ta ) ) ) $=
 ( wi a1i syl5d ) ABCDEFDCEHHAGIJ $.
 $}
 ${
 syl9r.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl9r.2 $e |- ( th -> ( ch -> ta ) ) $.
 syl9r $p |- ( th -> ( ph -> ( ps -> ta ) ) ) $=
 ( wi syl9 com12 ) ADBEHABCDEFGIJ $.
 $}
 ${
 syl10.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl10.2 $e |- ( ph -> ( ps -> ( th -> ta ) ) ) $.
 syl10.3 $e |- ( ch -> ( ta -> et ) ) $.
 syl10 $p |- ( ph -> ( ps -> ( th -> et ) ) ) $=
 ( wi syl6 syldd ) ABDEFHABCEFJGIKL $.
 $}
 ${
 a1ddd.1 $e |- ( ph -> ( ps -> ( ch -> ta ) ) ) $.
 a1ddd $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi ax-1 syl8 ) ABCEDEGFEDHI $.
 $}
 ${
 imim12d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imim12d.2 $e |- ( ph -> ( th -> ta ) ) $.
 imim12d $p |- ( ph -> ( ( ch -> th ) -> ( ps -> ta ) ) ) $=
 ( wi imim2d syl5d ) ABCCDHEFADECGIJ $.
 $}
 ${
 imim1d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imim1d $p |- ( ph -> ( ( ch -> th ) -> ( ps -> th ) ) ) $=
 ( idd imim12d ) ABCDDEADFG $.
 $}
 imim1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( wi id imim1d ) ABDZABCGEF $.
 pm2.83 $p |- ( ( ph -> ( ps -> ch ) )
 -> ( ( ph -> ( ch -> th ) ) -> ( ph -> ( ps -> th ) ) ) ) $=
 ( wi imim1 imim3i ) BCECDEBDEABCDFG $.
 peirceroll $p |- ( ( ( ( ph -> ps ) -> ph ) -> ph )
 -> ( ( ( ph -> ps ) -> ch ) -> ( ( ch -> ph ) -> ph ) ) ) $=
 ( wi imim1 id syl9r ) ABDZCDCADHADZIADZAHCAEJFG $.
 ${
 com3.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 com23 $p |- ( ph -> ( ch -> ( ps -> th ) ) ) $=
 ( wi pm2.27 syl9 ) ABCDFCDECDGH $.
 com3r $p |- ( ch -> ( ph -> ( ps -> th ) ) ) $=
 ( wi com23 com12 ) ACBDFABCDEGH $.
 com13 $p |- ( ch -> ( ps -> ( ph -> th ) ) ) $=
 ( com3r com23 ) CABDABCDEFG $.
 com3l $p |- ( ps -> ( ch -> ( ph -> th ) ) ) $=
 ( com3r ) CABDABCDEFF $.
 $}
 pm2.04 $p |- ( ( ph -> ( ps -> ch ) ) -> ( ps -> ( ph -> ch ) ) ) $=
 ( wi id com23 ) ABCDDZABCGEF $.
 ${
 com4.1 $e |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $.
 com34 $p |- ( ph -> ( ps -> ( th -> ( ch -> ta ) ) ) ) $=
 ( wi pm2.04 syl6 ) ABCDEGGDCEGGFCDEHI $.
 com4l $p |- ( ps -> ( ch -> ( th -> ( ph -> ta ) ) ) ) $=
 ( wi com3l com34 ) BCADEABCDEGFHI $.
 com4t $p |- ( ch -> ( th -> ( ph -> ( ps -> ta ) ) ) ) $=
 ( com4l ) BCDAEABCDEFGG $.
 com4r $p |- ( th -> ( ph -> ( ps -> ( ch -> ta ) ) ) ) $=
 ( com4t com4l ) CDABEABCDEFGH $.
 com24 $p |- ( ph -> ( th -> ( ch -> ( ps -> ta ) ) ) ) $=
 ( wi com4t com13 ) CDABEGABCDEFHI $.
 com14 $p |- ( th -> ( ps -> ( ch -> ( ph -> ta ) ) ) ) $=
 ( wi com4l com3r ) BCDAEGABCDEFHI $.
 $}
 ${
 com5.1 $e |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $.
 com45 $p |- ( ph -> ( ps -> ( ch -> ( ta -> ( th -> et ) ) ) ) ) $=
 ( wi pm2.04 syl8 ) ABCDEFHHEDFHHGDEFIJ $.
 com35 $p |- ( ph -> ( ps -> ( ta -> ( th -> ( ch -> et ) ) ) ) ) $=
 ( wi com34 com45 ) ABDECFHABDCEFABCDEFHGIJI $.
 com25 $p |- ( ph -> ( ta -> ( ch -> ( th -> ( ps -> et ) ) ) ) ) $=
 ( wi com24 com45 ) ADCEBFHADCBEFABCDEFHGIJI $.
 com5l $p |- ( ps -> ( ch -> ( th -> ( ta -> ( ph -> et ) ) ) ) ) $=
 ( wi com4l com45 ) BCDAEFABCDEFHGIJ $.
 com15 $p |- ( ta -> ( ps -> ( ch -> ( th -> ( ph -> et ) ) ) ) ) $=
 ( wi com5l com4r ) BCDEAFHABCDEFGIJ $.
 com52l $p |- ( ch -> ( th -> ( ta -> ( ph -> ( ps -> et ) ) ) ) ) $=
 ( com5l ) BCDEAFABCDEFGHH $.
 com52r $p |- ( th -> ( ta -> ( ph -> ( ps -> ( ch -> et ) ) ) ) ) $=
 ( com52l com5l ) CDEABFABCDEFGHI $.
 com5r $p |- ( ta -> ( ph -> ( ps -> ( ch -> ( th -> et ) ) ) ) ) $=
 ( com52l ) CDEABFABCDEFGHH $.
 $}
 imim12 $p |- ( ( ph -> ps ) ->
 ( ( ch -> th ) -> ( ( ps -> ch ) -> ( ph -> th ) ) ) ) $=
 ( wi imim2 imim1 syl9r ) CDEBCEBDEABEADECDBFABDGH $.
 jarr $p |- ( ( ( ph -> ps ) -> ch ) -> ( ps -> ch ) ) $=
 ( wi ax-1 imim1i ) BABDCBAEF $.
 ${
 jarri.1 $e |- ( ( ph -> ps ) -> ch ) $.
 jarri $p |- ( ps -> ch ) $=
 ( wi ax-1 syl ) BABECBAFDG $.
 $}
 ${
 pm2.86d.1 $e |- ( ph -> ( ( ps -> ch ) -> ( ps -> th ) ) ) $.
 pm2.86d $p |- ( ph -> ( ps -> ( ch -> th ) ) ) $=
 ( wi ax-1 syl5 com23 ) ACBDCBCFABDFCBGEHI $.
 $}
 pm2.86 $p |- ( ( ( ph -> ps ) -> ( ph -> ch ) ) ->
 ( ph -> ( ps -> ch ) ) ) $=
 ( wi id pm2.86d ) ABDACDDZABCGEF $.
 ${
 pm2.86i.1 $e |- ( ( ph -> ps ) -> ( ph -> ch ) ) $.
 pm2.86i $p |- ( ph -> ( ps -> ch ) ) $=
 ( wi jarri com12 ) BACABACEDFG $.
 $}
 loolin $p |- ( ( ( ph -> ps ) -> ( ps -> ph ) ) -> ( ps -> ph ) ) $=
 ( wi jarr pm2.43d ) ABCBACZCBAABFDE $.
 loowoz $p |- ( ( ( ph -> ps ) -> ( ph -> ch ) )
 -> ( ( ps -> ph ) -> ( ps -> ch ) ) ) $=
 ( wi jarr a2d ) ABDACDZDBACABGEF $.
 con4 $p |- ( ( -. ph -> -. ps ) -> ( ps -> ph ) ) $=
 ( ax-3 ) ABC $.
 ${
 con4i.1 $e |- ( -. ph -> -. ps ) $.
 con4i $p |- ( ps -> ph ) $=
 ( wn wi con4 ax-mp ) ADBDEBAECABFG $.
 $}
 ${
 con4d.1 $e |- ( ph -> ( -. ps -> -. ch ) ) $.
 con4d $p |- ( ph -> ( ch -> ps ) ) $=
 ( wn wi con4 syl ) ABECEFCBFDBCGH $.
 $}
 ${
 mt4.1 $e |- ph $.
 mt4.2 $e |- ( -. ps -> -. ph ) $.
 mt4 $p |- ps $=
 ( con4i ax-mp ) ABCBADEF $.
 $}
 ${
 mt4d.1 $e |- ( ph -> ps ) $.
 mt4d.2 $e |- ( ph -> ( -. ch -> -. ps ) ) $.
 mt4d $p |- ( ph -> ch ) $=
 ( con4d mpd ) ABCDACBEFG $.
 $}
 ${
 mt4i.1 $e |- ch $.
 mt4i.2 $e |- ( ph -> ( -. ps -> -. ch ) ) $.
 mt4i $p |- ( ph -> ps ) $=
 ( a1i mt4d ) ACBCADFEG $.
 $}
 ${
 pm2.21i.1 $e |- -. ph $.
 pm2.21i $p |- ( ph -> ps ) $=
 ( wn a1i con4i ) BAADBDCEF $.
 $}
 ${
 pm2.24ii.1 $e |- ph $.
 pm2.24ii.2 $e |- -. ph $.
 pm2.24ii $p |- ps $=
 ( pm2.21i ax-mp ) ABCABDEF $.
 $}
 ${
 pm2.21d.1 $e |- ( ph -> -. ps ) $.
 pm2.21d $p |- ( ph -> ( ps -> ch ) ) $=
 ( wn a1d con4d ) ACBABECEDFG $.
 $}
 ${
 pm2.21ddALT.1 $e |- ( ph -> ps ) $.
 pm2.21ddALT.2 $e |- ( ph -> -. ps ) $.
 $( (New usage is discouraged.) $) 
 pm2.21ddALT $p |- ( ph -> ch ) $=
 ( pm2.21d mpd ) ABCDABCEFG $.
 $}
 pm2.21 $p |- ( -. ph -> ( ph -> ps ) ) $=
 ( wn id pm2.21d ) ACZABFDE $.
 pm2.24 $p |- ( ph -> ( -. ph -> ps ) ) $=
 ( wn pm2.21 com12 ) ACABABDE $.
 jarl $p |- ( ( ( ph -> ps ) -> ch ) -> ( -. ph -> ch ) ) $=
 ( wn wi pm2.21 imim1i ) ADABECABFG $.
 ${
 jarli.1 $e |- ( ( ph -> ps ) -> ch ) $.
 jarli $p |- ( -. ph -> ch ) $=
 ( wn wi pm2.21 syl ) AEABFCABGDH $.
 $}
 ${
 pm2.18d.1 $e |- ( ph -> ( -. ps -> ps ) ) $.
 pm2.18d $p |- ( ph -> ps ) $=
 ( id wn pm2.21 sylcom mt4d ) AABADABEBAEZCBIFGH $.
 $}
 pm2.18 $p |- ( ( -. ph -> ph ) -> ph ) $=
 ( wn wi id pm2.18d ) ABACZAFDE $.
 ${
 pm2.18i.1 $e |- ( -. ph -> ph ) $.
 pm2.18i $p |- ph $=
 ( wn wi pm2.18 ax-mp ) ACADABAEF $.
 $}
 notnotr $p |- ( -. -. ph -> ph ) $=
 ( wn pm2.18 jarli ) ABAAACD $.
 ${
 notnotri.1 $e |- -. -. ph $.
 notnotri $p |- ph $=
 ( wn pm2.21i mt4 ) ACZCZABFGCBDE $.
 $( (New usage is discouraged.) $) 
 notnotriALT $p |- ph $=
 ( wn pm2.21i pm2.18i ) AACABDE $.
 $}
 ${
 notnotrd.1 $e |- ( ph -> -. -. ps ) $.
 notnotrd $p |- ( ph -> ps ) $=
 ( wn notnotr syl ) ABDDBCBEF $.
 $}
 ${
 con2d.1 $e |- ( ph -> ( ps -> -. ch ) ) $.
 con2d $p |- ( ph -> ( ch -> -. ps ) ) $=
 ( wn notnotr syl5 con4d ) ABEZCIEBACEBFDGH $.
 $}
 con2 $p |- ( ( ph -> -. ps ) -> ( ps -> -. ph ) ) $=
 ( wn wi id con2d ) ABCDZABGEF $.
 ${
 mt2d.1 $e |- ( ph -> ch ) $.
 mt2d.2 $e |- ( ph -> ( ps -> -. ch ) ) $.
 mt2d $p |- ( ph -> -. ps ) $=
 ( wn con2d mpd ) ACBFDABCEGH $.
 $}
 ${
 mt2i.1 $e |- ch $.
 mt2i.2 $e |- ( ph -> ( ps -> -. ch ) ) $.
 mt2i $p |- ( ph -> -. ps ) $=
 ( a1i mt2d ) ABCCADFEG $.
 $}
 ${
 nsyl3.1 $e |- ( ph -> -. ps ) $.
 nsyl3.2 $e |- ( ch -> ps ) $.
 nsyl3 $p |- ( ch -> -. ph ) $=
 ( wn wi a1i mt2d ) CABEABFGCDHI $.
 $}
 ${
 con2i.a $e |- ( ph -> -. ps ) $.
 con2i $p |- ( ps -> -. ph ) $=
 ( id nsyl3 ) ABBCBDE $.
 $}
 ${
 nsyl.1 $e |- ( ph -> -. ps ) $.
 nsyl.2 $e |- ( ch -> ps ) $.
 nsyl $p |- ( ph -> -. ch ) $=
 ( nsyl3 con2i ) CAABCDEFG $.
 $}
 ${
 nsyl2.1 $e |- ( ph -> -. ps ) $.
 nsyl2.2 $e |- ( -. ch -> ps ) $.
 nsyl2 $p |- ( ph -> ch ) $=
 ( wn nsyl3 con4i ) CAABCFDEGH $.
 $}
 notnot $p |- ( ph -> -. -. ph ) $=
 ( wn id con2i ) ABZAECD $.
 ${
 notnoti.1 $e |- ph $.
 notnoti $p |- -. -. ph $=
 ( wn notnot ax-mp ) AACCBADE $.
 $}
 ${
 notnotd.1 $e |- ( ph -> ps ) $.
 notnotd $p |- ( ph -> -. -. ps ) $=
 ( wn notnot syl ) ABBDDCBEF $.
 $}
 ${
 con1d.1 $e |- ( ph -> ( -. ps -> ch ) ) $.
 con1d $p |- ( ph -> ( -. ch -> ps ) ) $=
 ( wn notnot syl6 con4d ) ABCEZABECIEDCFGH $.
 $}
 con1 $p |- ( ( -. ph -> ps ) -> ( -. ps -> ph ) ) $=
 ( wn wi id con1d ) ACBDZABGEF $.
 ${
 con1i.1 $e |- ( -. ph -> ps ) $.
 con1i $p |- ( -. ps -> ph ) $=
 ( wn id nsyl2 ) BDZBAGECF $.
 $}
 ${
 mt3d.1 $e |- ( ph -> -. ch ) $.
 mt3d.2 $e |- ( ph -> ( -. ps -> ch ) ) $.
 mt3d $p |- ( ph -> ps ) $=
 ( wn con1d mpd ) ACFBDABCEGH $.
 $}
 ${
 mt3i.1 $e |- -. ch $.
 mt3i.2 $e |- ( ph -> ( -. ps -> ch ) ) $.
 mt3i $p |- ( ph -> ps ) $=
 ( wn a1i mt3d ) ABCCFADGEH $.
 $}
 ${
 pm2.24i.1 $e |- ph $.
 pm2.24i $p |- ( -. ph -> ps ) $=
 ( wn a1i con1i ) BAABDCEF $.
 $}
 ${
 pm2.24d.1 $e |- ( ph -> ps ) $.
 pm2.24d $p |- ( ph -> ( -. ps -> ch ) ) $=
 ( wn a1d con1d ) ACBABCEDFG $.
 $}
 ${
 con3d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 con3d $p |- ( ph -> ( -. ch -> -. ps ) ) $=
 ( wn notnotr syl5 con1d ) ABEZCIEBACBFDGH $.
 $}
 con3 $p |- ( ( ph -> ps ) -> ( -. ps -> -. ph ) ) $=
 ( wi id con3d ) ABCZABFDE $.
 ${
 con3i.a $e |- ( ph -> ps ) $.
 con3i $p |- ( -. ps -> -. ph ) $=
 ( wn id nsyl ) BDZBAGECF $.
 $}
 ${
 con3rr3.1 $e |- ( ph -> ( ps -> ch ) ) $.
 con3rr3 $p |- ( -. ch -> ( ph -> -. ps ) ) $=
 ( wn con3d com12 ) ACEBEABCDFG $.
 $}
 ${
 nsyld.1 $e |- ( ph -> ( ps -> -. ch ) ) $.
 nsyld.2 $e |- ( ph -> ( ta -> ch ) ) $.
 nsyld $p |- ( ph -> ( ps -> -. ta ) ) $=
 ( wn con3d syld ) ABCGDGEADCFHI $.
 $}
 ${
 nsyli.1 $e |- ( ph -> ( ps -> ch ) ) $.
 nsyli.2 $e |- ( th -> -. ch ) $.
 nsyli $p |- ( ph -> ( th -> -. ps ) ) $=
 ( wn con3d syl5 ) DCGABGFABCEHI $.
 $}
 ${
 nsyl4.1 $e |- ( ph -> ps ) $.
 nsyl4.2 $e |- ( -. ph -> ch ) $.
 nsyl4 $p |- ( -. ch -> ps ) $=
 ( wn con1i syl ) CFABACEGDH $.
 nsyl5 $p |- ( -. ps -> ch ) $=
 ( nsyl4 con1i ) CBABCDEFG $.
 $}
 pm3.2im $p |- ( ph -> ( ps -> -. ( ph -> -. ps ) ) ) $=
 ( wn wi pm2.27 con2d ) AABCZDBAGEF $.
 ${
 jc.1 $e |- ( ph -> ps ) $.
 jc.2 $e |- ( ph -> ch ) $.
 jc $p |- ( ph -> -. ( ps -> -. ch ) ) $=
 ( wn wi pm3.2im sylc ) ABCBCFGFDEBCHI $.
 $}
 jcn $p |- ( ph -> ( -. ps -> -. ( ph -> ps ) ) ) $=
 ( wi pm2.27 con3d ) AABCBABDE $.
 ${
 jcnd.1 $e |- ( ph -> ps ) $.
 jcnd.2 $e |- ( ph -> -. ch ) $.
 jcnd $p |- ( ph -> -. ( ps -> ch ) ) $=
 ( wn wi jcn sylc ) ABCFBCGFDEBCHI $.
 $}
 ${
 impi.1 $e |- ( ph -> ( ps -> ch ) ) $.
 impi $p |- ( -. ( ph -> -. ps ) -> ch ) $=
 ( wn wi con3rr3 con1i ) CABEFABCDGH $.
 $}
 ${
 expi.1 $e |- ( -. ( ph -> -. ps ) -> ch ) $.
 expi $p |- ( ph -> ( ps -> ch ) ) $=
 ( wn wi pm3.2im syl6 ) ABABEFECABGDH $.
 $}
 simprim $p |- ( -. ( ph -> -. ps ) -> ps ) $=
 ( idd impi ) ABBABCD $.
 simplim $p |- ( -. ( ph -> ps ) -> ph ) $=
 ( wi pm2.21 con1i ) AABCABDE $.
 pm2.5g $p |- ( -. ( ph -> ps ) -> ( -. ph -> ch ) ) $=
 ( wi wn simplim pm2.24d ) ABDEACABFG $.
 pm2.5 $p |- ( -. ( ph -> ps ) -> ( -. ph -> ps ) ) $=
 ( pm2.5g ) ABBC $.
 conax1 $p |- ( -. ( ph -> ps ) -> -. ps ) $=
 ( wi ax-1 con3i ) BABCBADE $.
 conax1k $p |- ( -. ( ph -> ps ) -> ( ch -> -. ps ) ) $=
 ( wi wn conax1 a1d ) ABDEBECABFG $.
 pm2.51 $p |- ( -. ( ph -> ps ) -> ( ph -> -. ps ) ) $=
 ( conax1k ) ABAC $.
 pm2.52 $p |- ( -. ( ph -> ps ) -> ( -. ph -> -. ps ) ) $=
 ( wn conax1k ) ABACD $.
 pm2.521g $p |- ( -. ( ph -> ps ) -> ( ps -> ch ) ) $=
 ( wi wn conax1 pm2.21d ) ABDEBCABFG $.
 pm2.521g2 $p |- ( -. ( ph -> ps ) -> ( ch -> ph ) ) $=
 ( wi wn simplim a1d ) ABDEACABFG $.
 pm2.521 $p |- ( -. ( ph -> ps ) -> ( ps -> ph ) ) $=
 ( pm2.521g ) ABAC $.
 expt $p |- ( ( -. ( ph -> -. ps ) -> ch ) -> ( ph -> ( ps -> ch ) ) ) $=
 ( wn wi pm3.2im id syl9r ) ABABDEDZICEZCABFJGH $.
 $( (New usage is discouraged.) $) 
 exptOLD $p |- ( ( -. ( ph -> -. ps ) -> ch ) -> ( ph -> ( ps -> ch ) ) ) $=
 ( wn wi pm3.2im imim1d com12 ) AABDEDZCEBCEABICABFGH $.
 impt $p |- ( ( ph -> ( ps -> ch ) ) -> ( -. ( ph -> -. ps ) -> ch ) ) $=
 ( wi wn simprim simplim imim1i mpdi ) ABCDZDABEZDEZBCABFLAJAKGHI $.
 ${
 pm2.61d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 pm2.61d.2 $e |- ( ph -> ( -. ps -> ch ) ) $.
 pm2.61d $p |- ( ph -> ch ) $=
 ( wn con1d syld pm2.18d ) ACACFBCABCEGDHI $.
 $}
 ${
 pm2.61d1.1 $e |- ( ph -> ( ps -> ch ) ) $.
 pm2.61d1.2 $e |- ( -. ps -> ch ) $.
 pm2.61d1 $p |- ( ph -> ch ) $=
 ( wn wi a1i pm2.61d ) ABCDBFCGAEHI $.
 $}
 ${
 pm2.61d2.1 $e |- ( ph -> ( -. ps -> ch ) ) $.
 pm2.61d2.2 $e |- ( ps -> ch ) $.
 pm2.61d2 $p |- ( ph -> ch ) $=
 ( wi a1i pm2.61d ) ABCBCFAEGDH $.
 $}
 ${
 pm2.61i.1 $e |- ( ph -> ps ) $.
 pm2.61i.2 $e |- ( -. ph -> ps ) $.
 pm2.61i $p |- ps $=
 ( nsyl4 pm2.18i ) BABBCDEF $.
 $}
 ${
 pm2.61ii.1 $e |- ( -. ph -> ( -. ps -> ch ) ) $.
 pm2.61ii.2 $e |- ( ph -> ch ) $.
 pm2.61ii.3 $e |- ( ps -> ch ) $.
 pm2.61ii $p |- ch $=
 ( wn pm2.61d2 pm2.61i ) ACEAGBCDFHI $.
 $}
 ${
 pm2.61nii.1 $e |- ( ph -> ( ps -> ch ) ) $.
 pm2.61nii.2 $e |- ( -. ph -> ch ) $.
 pm2.61nii.3 $e |- ( -. ps -> ch ) $.
 pm2.61nii $p |- ch $=
 ( pm2.61d1 pm2.61i ) ACABCDFGEH $.
 $}
 ${
 pm2.61iii.1 $e |- ( -. ph -> ( -. ps -> ( -. ch -> th ) ) ) $.
 pm2.61iii.2 $e |- ( ph -> th ) $.
 pm2.61iii.3 $e |- ( ps -> th ) $.
 pm2.61iii.4 $e |- ( ch -> th ) $.
 pm2.61iii $p |- th $=
 ( wn wi a1d pm2.61ii pm2.61i ) CDHABCIZDJEADNFKBDNGKLM $.
 $}
 ${
 ja.1 $e |- ( -. ph -> ch ) $.
 ja.2 $e |- ( ps -> ch ) $.
 ja $p |- ( ( ph -> ps ) -> ch ) $=
 ( wi imim2i pm2.61d1 ) ABFACBCAEGDH $.
 $}
 ${
 jad.1 $e |- ( ph -> ( -. ps -> th ) ) $.
 jad.2 $e |- ( ph -> ( ch -> th ) ) $.
 jad $p |- ( ph -> ( ( ps -> ch ) -> th ) ) $=
 ( wi wn com12 ja ) BCGADBCADGABHDEIACDFIJI $.
 $}
 pm2.01 $p |- ( ( ph -> -. ph ) -> -. ph ) $=
 ( wn id ja ) AABZEECZFD $.
 ${
 pm2.01i.1 $e |- ( ph -> -. ph ) $.
 pm2.01i $p |- -. ph $=
 ( wn wi pm2.01 ax-mp ) AACZDGBAEF $.
 $}
 ${
 pm2.01d.1 $e |- ( ph -> ( ps -> -. ps ) ) $.
 pm2.01d $p |- ( ph -> -. ps ) $=
 ( wn id pm2.61d1 ) ABBDZCGEF $.
 $}
 pm2.6 $p |- ( ( -. ph -> ps ) -> ( ( ph -> ps ) -> ps ) ) $=
 ( wn wi id idd jad ) ACBDZABBHEHBFG $.
 pm2.61 $p |- ( ( ph -> ps ) -> ( ( -. ph -> ps ) -> ps ) ) $=
 ( wn wi pm2.6 com12 ) ACBDABDBABEF $.
 pm2.65 $p |- ( ( ph -> ps ) -> ( ( ph -> -. ps ) -> -. ph ) ) $=
 ( wi wn idd con3 jad ) ABCZABDADZHIEABFG $.
 ${
 pm2.65i.1 $e |- ( ph -> ps ) $.
 pm2.65i.2 $e |- ( ph -> -. ps ) $.
 pm2.65i $p |- -. ph $=
 ( nsyl3 pm2.01i ) AABADCEF $.
 $( (New usage is discouraged.) $) 
 pm2.65iOLD $p |- -. ph $=
 ( wn con2i con3i pm2.61i ) BAEABDFABCGH $.
 $}
 ${
 pm2.21dd.1 $e |- ( ph -> ps ) $.
 pm2.21dd.2 $e |- ( ph -> -. ps ) $.
 pm2.21dd $p |- ( ph -> ch ) $=
 ( pm2.65i pm2.21i ) ACABDEFG $.
 $}
 ${
 pm2.65d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 pm2.65d.2 $e |- ( ph -> ( ps -> -. ch ) ) $.
 pm2.65d $p |- ( ph -> -. ps ) $=
 ( nsyld pm2.01d ) ABABCBEDFG $.
 $}
 ${
 mto.1 $e |- -. ps $.
 mto.2 $e |- ( ph -> ps ) $.
 mto $p |- -. ph $=
 ( wn a1i pm2.65i ) ABDBEACFG $.
 $}
 ${
 mtod.1 $e |- ( ph -> -. ch ) $.
 mtod.2 $e |- ( ph -> ( ps -> ch ) ) $.
 mtod $p |- ( ph -> -. ps ) $=
 ( wn a1d pm2.65d ) ABCEACFBDGH $.
 $}
 ${
 mtoi.1 $e |- -. ch $.
 mtoi.2 $e |- ( ph -> ( ps -> ch ) ) $.
 mtoi $p |- ( ph -> -. ps ) $=
 ( wn a1i mtod ) ABCCFADGEH $.
 $}
 ${
 mt2.1 $e |- ps $.
 mt2.2 $e |- ( ph -> -. ps ) $.
 mt2 $p |- -. ph $=
 ( a1i pm2.65i ) ABBACEDF $.
 $}
 ${
 mt3.1 $e |- -. ps $.
 mt3.2 $e |- ( -. ph -> ps ) $.
 mt3 $p |- ph $=
 ( wn mto notnotri ) AAEBCDFG $.
 $}
 peirce $p |- ( ( ( ph -> ps ) -> ph ) -> ph ) $=
 ( wi simplim id ja ) ABCAAABDAEF $.
 looinv $p |- ( ( ( ph -> ps ) -> ps ) -> ( ( ps -> ph ) -> ph ) ) $=
 ( wi imim1 peirce syl6 ) ABCZBCBACGACAGBADABEF $.
 bijust0 $p |- -. ( ( ph -> ph ) -> -. ( ph -> ph ) ) $=
 ( wi wn id pm2.01 mt2 ) AABZGCBGADGEF $.
 bijust $p |- -. ( ( -. ( ( ph -> ps ) -> -. ( ps -> ph ) )
 -> -. ( ( ph -> ps ) -> -. ( ps -> ph ) ) )
 -> -. ( -. ( ( ph -> ps ) -> -. ( ps -> ph ) )
 -> -. ( ( ph -> ps ) -> -. ( ps -> ph ) ) ) ) $=
 ( wi wn bijust0 ) ABCBACDCDE $.
 $c <-> $. 
 wb $a wff ( ph <-> ps ) $.
 df-bi $a |- -. ( ( ( ph <-> ps ) -> -. ( ( ph -> ps ) -> -. ( ps -> ph ) ) )
 -> -. ( -. ( ( ph -> ps ) -> -. ( ps -> ph ) ) -> ( ph <-> ps ) ) ) $.
 impbi $p |- ( ( ph -> ps ) -> ( ( ps -> ph ) -> ( ph <-> ps ) ) ) $=
 ( wi wb wn df-bi simprim ax-mp expi ) ABCZBACZABDZLJKECEZCZMLCZECEOABFNOGHI
 $.
 ${
 impbii.1 $e |- ( ph -> ps ) $.
 impbii.2 $e |- ( ps -> ph ) $.
 impbii $p |- ( ph <-> ps ) $=
 ( wi wb impbi mp2 ) ABEBAEABFCDABGH $.
 $}
 ${
 impbidd.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 impbidd.2 $e |- ( ph -> ( ps -> ( th -> ch ) ) ) $.
 impbidd $p |- ( ph -> ( ps -> ( ch <-> th ) ) ) $=
 ( wi wb impbi syl6c ) ABCDGDCGCDHEFCDIJ $.
 $}
 ${
 impbid21d.1 $e |- ( ps -> ( ch -> th ) ) $.
 impbid21d.2 $e |- ( ph -> ( th -> ch ) ) $.
 impbid21d $p |- ( ph -> ( ps -> ( ch <-> th ) ) ) $=
 ( wi wb impbi syl2imc ) BCDGADCGCDHEFCDIJ $.
 $}
 ${
 impbid.1 $e |- ( ph -> ( ps -> ch ) ) $.
 impbid.2 $e |- ( ph -> ( ch -> ps ) ) $.
 impbid $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wb impbid21d pm2.43i ) ABCFAABCDEGH $.
 $}
 dfbi1 $p |- ( ( ph <-> ps ) <-> -. ( ( ph -> ps ) -> -. ( ps -> ph ) ) ) $=
 ( wb wi wn df-bi impbi con3rr3 mt3 ) ABCZABDBADEDEZCZJKDZKJDZEDABFMNLJKGHI
 $.
 $( (New usage is discouraged.) $) 
 dfbi1ALT $p |-
 ( ( ph <-> ps ) <-> -. ( ( ph -> ps ) -> -. ( ps -> ph ) ) ) $=
 ( wch wth wb wi wn df-bi ax-1 ax-mp ax-3 ax-2 ) ABEZABFBAFGFGZFNMFGFGZMNEZA
 BHCDCFFZOPFZCDIRGZQGZFZQRFSPOFZSFZFZUASUBISUCTFZFZUDUAFUEUFTGZUCGZFZUEUHUIM
 NHUHUGIJTUCKJUESIJSUCTLJJRQKJJJ $.
 biimp $p |- ( ( ph <-> ps ) -> ( ph -> ps ) ) $=
 ( wb wi wn df-bi simplim ax-mp syl ) ABCZABDZBADEZDEZKJMDZMJDEZDENABFNOGHKL
 GI $.
 ${
 biimpi.1 $e |- ( ph <-> ps ) $.
 biimpi $p |- ( ph -> ps ) $=
 ( wb wi biimp ax-mp ) ABDABECABFG $.
 $}
 ${
 sylbi.1 $e |- ( ph <-> ps ) $.
 sylbi.2 $e |- ( ps -> ch ) $.
 sylbi $p |- ( ph -> ch ) $=
 ( biimpi syl ) ABCABDFEG $.
 $}
 ${
 sylib.1 $e |- ( ph -> ps ) $.
 sylib.2 $e |- ( ps <-> ch ) $.
 sylib $p |- ( ph -> ch ) $=
 ( biimpi syl ) ABCDBCEFG $.
 $}
 ${
 sylbb.1 $e |- ( ph <-> ps ) $.
 sylbb.2 $e |- ( ps <-> ch ) $.
 sylbb $p |- ( ph -> ch ) $=
 ( biimpi sylbi ) ABCDBCEFG $.
 $}
 biimpr $p |- ( ( ph <-> ps ) -> ( ps -> ph ) ) $=
 ( wb wi wn dfbi1 simprim sylbi ) ABCABDZBADZEDEJABFIJGH $.
 bicom1 $p |- ( ( ph <-> ps ) -> ( ps <-> ph ) ) $=
 ( wb biimpr biimp impbid ) ABCBAABDABEF $.
 bicom $p |- ( ( ph <-> ps ) <-> ( ps <-> ph ) ) $=
 ( wb bicom1 impbii ) ABCBACABDBADE $.
 ${
 bicomd.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bicomd $p |- ( ph -> ( ch <-> ps ) ) $=
 ( wb bicom sylib ) ABCECBEDBCFG $.
 $}
 ${
 bicomi.1 $e |- ( ph <-> ps ) $.
 bicomi $p |- ( ps <-> ph ) $=
 ( wb bicom1 ax-mp ) ABDBADCABEF $.
 $}
 ${
 impbid1.1 $e |- ( ph -> ( ps -> ch ) ) $.
 impbid1.2 $e |- ( ch -> ps ) $.
 impbid1 $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wi a1i impbid ) ABCDCBFAEGH $.
 $}
 ${
 impbid2.1 $e |- ( ps -> ch ) $.
 impbid2.2 $e |- ( ph -> ( ch -> ps ) ) $.
 impbid2 $p |- ( ph -> ( ps <-> ch ) ) $=
 ( impbid1 bicomd ) ACBACBEDFG $.
 $}
 ${
 impcon4bid.1 $e |- ( ph -> ( ps -> ch ) ) $.
 impcon4bid.2 $e |- ( ph -> ( -. ps -> -. ch ) ) $.
 impcon4bid $p |- ( ph -> ( ps <-> ch ) ) $=
 ( con4d impbid ) ABCDABCEFG $.
 $}
 ${
 biimpri.1 $e |- ( ph <-> ps ) $.
 biimpri $p |- ( ps -> ph ) $=
 ( bicomi biimpi ) BAABCDE $.
 $}
 ${
 biimpd.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 biimpd $p |- ( ph -> ( ps -> ch ) ) $=
 ( wb wi biimp syl ) ABCEBCFDBCGH $.
 $}
 ${
 mpbi.min $e |- ph $.
 mpbi.maj $e |- ( ph <-> ps ) $.
 mpbi $p |- ps $=
 ( biimpi ax-mp ) ABCABDEF $.
 $}
 ${
 mpbir.min $e |- ps $.
 mpbir.maj $e |- ( ph <-> ps ) $.
 mpbir $p |- ph $=
 ( biimpri ax-mp ) BACABDEF $.
 $}
 ${
 mpbid.min $e |- ( ph -> ps ) $.
 mpbid.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mpbid $p |- ( ph -> ch ) $=
 ( biimpd mpd ) ABCDABCEFG $.
 $}
 ${
 mpbii.min $e |- ps $.
 mpbii.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mpbii $p |- ( ph -> ch ) $=
 ( a1i mpbid ) ABCBADFEG $.
 $}
 ${
 sylibr.1 $e |- ( ph -> ps ) $.
 sylibr.2 $e |- ( ch <-> ps ) $.
 sylibr $p |- ( ph -> ch ) $=
 ( biimpri syl ) ABCDCBEFG $.
 $}
 ${
 sylbir.1 $e |- ( ps <-> ph ) $.
 sylbir.2 $e |- ( ps -> ch ) $.
 sylbir $p |- ( ph -> ch ) $=
 ( biimpri syl ) ABCBADFEG $.
 $}
 ${
 sylbbr.1 $e |- ( ph <-> ps ) $.
 sylbbr.2 $e |- ( ps <-> ch ) $.
 sylbbr $p |- ( ch -> ph ) $=
 ( biimpri sylibr ) CBABCEFDG $.
 $}
 ${
 sylbb1.1 $e |- ( ph <-> ps ) $.
 sylbb1.2 $e |- ( ph <-> ch ) $.
 sylbb1 $p |- ( ps -> ch ) $=
 ( biimpri sylib ) BACABDFEG $.
 $}
 ${
 sylbb2.1 $e |- ( ph <-> ps ) $.
 sylbb2.2 $e |- ( ch <-> ps ) $.
 sylbb2 $p |- ( ph -> ch ) $=
 ( biimpri sylbi ) ABCDCBEFG $.
 $}
 ${
 sylibd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sylibd.2 $e |- ( ph -> ( ch <-> th ) ) $.
 sylibd $p |- ( ph -> ( ps -> th ) ) $=
 ( biimpd syld ) ABCDEACDFGH $.
 $}
 ${
 sylbid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 sylbid.2 $e |- ( ph -> ( ch -> th ) ) $.
 sylbid $p |- ( ph -> ( ps -> th ) ) $=
 ( biimpd syld ) ABCDABCEGFH $.
 $}
 ${
 mpbidi.min $e |- ( th -> ( ph -> ps ) ) $.
 mpbidi.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mpbidi $p |- ( th -> ( ph -> ch ) ) $=
 ( biimpd sylcom ) DABCEABCFGH $.
 $}
 ${
 biimtrid.1 $e |- ( ph <-> ps ) $.
 biimtrid.2 $e |- ( ch -> ( ps -> th ) ) $.
 biimtrid $p |- ( ch -> ( ph -> th ) ) $=
 ( biimpi syl5 ) ABCDABEGFH $.
 $}
 ${
 biimtrrid.1 $e |- ( ps <-> ph ) $.
 biimtrrid.2 $e |- ( ch -> ( ps -> th ) ) $.
 biimtrrid $p |- ( ch -> ( ph -> th ) ) $=
 ( biimpri syl5 ) ABCDBAEGFH $.
 $}
 ${
 imbitrid.1 $e |- ( ph -> ps ) $.
 imbitrid.2 $e |- ( ch -> ( ps <-> th ) ) $.
 imbitrid $p |- ( ch -> ( ph -> th ) ) $=
 ( biimpd syl5 ) ABCDECBDFGH $.
 syl5ibcom $p |- ( ph -> ( ch -> th ) ) $=
 ( imbitrid com12 ) CADABCDEFGH $.
 $}
 ${
 imbitrrid.1 $e |- ( ph -> th ) $.
 imbitrrid.2 $e |- ( ch -> ( ps <-> th ) ) $.
 imbitrrid $p |- ( ch -> ( ph -> ps ) ) $=
 ( bicomd imbitrid ) ADCBECBDFGH $.
 syl5ibrcom $p |- ( ph -> ( ch -> ps ) ) $=
 ( imbitrrid com12 ) CABABCDEFGH $.
 $}
 ${
 biimprd.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 biimprd $p |- ( ph -> ( ch -> ps ) ) $=
 ( id imbitrrid ) CBACCEDF $.
 $}
 ${
 biimpcd.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 biimpcd $p |- ( ps -> ( ph -> ch ) ) $=
 ( id syl5ibcom ) BBACBEDF $.
 biimprcd $p |- ( ch -> ( ph -> ps ) ) $=
 ( id syl5ibrcom ) CBACCEDF $.
 $}
 ${
 imbitrdi.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imbitrdi.2 $e |- ( ch <-> th ) $.
 imbitrdi $p |- ( ph -> ( ps -> th ) ) $=
 ( biimpi syl6 ) ABCDECDFGH $.
 $}
 ${
 imbitrrdi.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imbitrrdi.2 $e |- ( th <-> ch ) $.
 imbitrrdi $p |- ( ph -> ( ps -> th ) ) $=
 ( biimpri syl6 ) ABCDEDCFGH $.
 $}
 ${
 biimtrdi.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 biimtrdi.2 $e |- ( ch -> th ) $.
 biimtrdi $p |- ( ph -> ( ps -> th ) ) $=
 ( biimpd syl6 ) ABCDABCEGFH $.
 $}
 ${
 biimtrrdi.1 $e |- ( ph -> ( ch <-> ps ) ) $.
 biimtrrdi.2 $e |- ( ch -> th ) $.
 biimtrrdi $p |- ( ph -> ( ps -> th ) ) $=
 ( biimprd syl6 ) ABCDACBEGFH $.
 $}
 ${
 syl7bi.1 $e |- ( ph <-> ps ) $.
 syl7bi.2 $e |- ( ch -> ( th -> ( ps -> ta ) ) ) $.
 syl7bi $p |- ( ch -> ( th -> ( ph -> ta ) ) ) $=
 ( biimpi syl7 ) ABCDEABFHGI $.
 $}
 ${
 syl8ib.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 syl8ib.2 $e |- ( th <-> ta ) $.
 syl8ib $p |- ( ph -> ( ps -> ( ch -> ta ) ) ) $=
 ( biimpi syl8 ) ABCDEFDEGHI $.
 $}
 ${
 mpbird.min $e |- ( ph -> ch ) $.
 mpbird.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mpbird $p |- ( ph -> ps ) $=
 ( biimprd mpd ) ACBDABCEFG $.
 $}
 ${
 mpbiri.min $e |- ch $.
 mpbiri.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mpbiri $p |- ( ph -> ps ) $=
 ( a1i mpbird ) ABCCADFEG $.
 $}
 ${
 sylibrd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sylibrd.2 $e |- ( ph -> ( th <-> ch ) ) $.
 sylibrd $p |- ( ph -> ( ps -> th ) ) $=
 ( biimprd syld ) ABCDEADCFGH $.
 $}
 ${
 sylbird.1 $e |- ( ph -> ( ch <-> ps ) ) $.
 sylbird.2 $e |- ( ph -> ( ch -> th ) ) $.
 sylbird $p |- ( ph -> ( ps -> th ) ) $=
 ( biimprd syld ) ABCDACBEGFH $.
 $}
 biid $p |- ( ph <-> ph ) $=
 ( id impbii ) AAABZDC $.
 biidd $p |- ( ph -> ( ps <-> ps ) ) $=
 ( wb biid a1i ) BBCABDE $.
 pm5.1im $p |- ( ph -> ( ps -> ( ph <-> ps ) ) ) $=
 ( ax-1 impbid21d ) ABABBACABCD $.
 ${
 2th.1 $e |- ph $.
 2th.2 $e |- ps $.
 2th $p |- ( ph <-> ps ) $=
 ( a1i impbii ) ABBADEABCEF $.
 $}
 ${
 2thd.1 $e |- ( ph -> ps ) $.
 2thd.2 $e |- ( ph -> ch ) $.
 2thd $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wb pm5.1im sylc ) ABCBCFDEBCGH $.
 $}
 monothetic $p |- ( ( ph -> ph ) <-> ( ps -> ps ) ) $=
 ( wi id 2th ) AACBBCADBDE $.
 ${
 ibi.1 $e |- ( ph -> ( ph <-> ps ) ) $.
 ibi $p |- ( ph -> ps ) $=
 ( id mpbid ) AABADCE $.
 $}
 ${
 ibir.1 $e |- ( ph -> ( ps <-> ph ) ) $.
 ibir $p |- ( ph -> ps ) $=
 ( bicomd ibi ) ABABACDE $.
 $}
 ${
 ibd.1 $e |- ( ph -> ( ps -> ( ps <-> ch ) ) ) $.
 ibd $p |- ( ph -> ( ps -> ch ) ) $=
 ( wb biimp syli ) BABCECDBCFG $.
 $}
 pm5.74 $p |- ( ( ph -> ( ps <-> ch ) ) <->
 ( ( ph -> ps ) <-> ( ph -> ch ) ) ) $=
 ( wb wi biimp imim3i biimpr impbid pm2.86d impbidd impbii ) ABCDZEZABEZACEZ
 DZNOPMBCABCFGMCBABCHGIQABCQABCOPFJQACBOPHJKL $.
 ${
 pm5.74i.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 pm5.74i $p |- ( ( ph -> ps ) <-> ( ph -> ch ) ) $=
 ( wb wi pm5.74 mpbi ) ABCEFABFACFEDABCGH $.
 $}
 ${
 pm5.74ri.1 $e |- ( ( ph -> ps ) <-> ( ph -> ch ) ) $.
 pm5.74ri $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wb wi pm5.74 mpbir ) ABCEFABFACFEDABCGH $.
 $}
 ${
 pm5.74d.1 $e |- ( ph -> ( ps -> ( ch <-> th ) ) ) $.
 pm5.74d $p |- ( ph -> ( ( ps -> ch ) <-> ( ps -> th ) ) ) $=
 ( wb wi pm5.74 sylib ) ABCDFGBCGBDGFEBCDHI $.
 $}
 ${
 pm5.74rd.1 $e |- ( ph -> ( ( ps -> ch ) <-> ( ps -> th ) ) ) $.
 pm5.74rd $p |- ( ph -> ( ps -> ( ch <-> th ) ) ) $=
 ( wi wb pm5.74 sylibr ) ABCFBDFGBCDGFEBCDHI $.
 $}
 ${
 bitri.1 $e |- ( ph <-> ps ) $.
 bitri.2 $e |- ( ps <-> ch ) $.
 bitri $p |- ( ph <-> ch ) $=
 ( sylbb sylbbr impbii ) ACABCDEFABCDEGH $.
 $}
 ${
 bitr2i.1 $e |- ( ph <-> ps ) $.
 bitr2i.2 $e |- ( ps <-> ch ) $.
 bitr2i $p |- ( ch <-> ph ) $=
 ( bitri bicomi ) ACABCDEFG $.
 $}
 ${
 bitr3i.1 $e |- ( ps <-> ph ) $.
 bitr3i.2 $e |- ( ps <-> ch ) $.
 bitr3i $p |- ( ph <-> ch ) $=
 ( bicomi bitri ) ABCBADFEG $.
 $}
 ${
 bitr4i.1 $e |- ( ph <-> ps ) $.
 bitr4i.2 $e |- ( ch <-> ps ) $.
 bitr4i $p |- ( ph <-> ch ) $=
 ( bicomi bitri ) ABCDCBEFG $.
 $}
 ${
 bitrd.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitrd.2 $e |- ( ph -> ( ch <-> th ) ) $.
 bitrd $p |- ( ph -> ( ps <-> th ) ) $=
 ( wi pm5.74i bitri pm5.74ri ) ABDABGACGADGABCEHACDFHIJ $.
 $}
 ${
 bitr2d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitr2d.2 $e |- ( ph -> ( ch <-> th ) ) $.
 bitr2d $p |- ( ph -> ( th <-> ps ) ) $=
 ( bitrd bicomd ) ABDABCDEFGH $.
 $}
 ${
 bitr3d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitr3d.2 $e |- ( ph -> ( ps <-> th ) ) $.
 bitr3d $p |- ( ph -> ( ch <-> th ) ) $=
 ( bicomd bitrd ) ACBDABCEGFH $.
 $}
 ${
 bitr4d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitr4d.2 $e |- ( ph -> ( th <-> ch ) ) $.
 bitr4d $p |- ( ph -> ( ps <-> th ) ) $=
 ( bicomd bitrd ) ABCDEADCFGH $.
 $}
 ${
 bitrid.1 $e |- ( ph <-> ps ) $.
 bitrid.2 $e |- ( ch -> ( ps <-> th ) ) $.
 bitrid $p |- ( ch -> ( ph <-> th ) ) $=
 ( wb a1i bitrd ) CABDABGCEHFI $.
 $}
 ${
 bitr2id.1 $e |- ( ph <-> ps ) $.
 bitr2id.2 $e |- ( ch -> ( ps <-> th ) ) $.
 bitr2id $p |- ( ch -> ( th <-> ph ) ) $=
 ( bitrid bicomd ) CADABCDEFGH $.
 $}
 ${
 bitr3id.1 $e |- ( ps <-> ph ) $.
 bitr3id.2 $e |- ( ch -> ( ps <-> th ) ) $.
 bitr3id $p |- ( ch -> ( ph <-> th ) ) $=
 ( bicomi bitrid ) ABCDBAEGFH $.
 $}
 ${
 bitr3di.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitr3di.2 $e |- ( ps <-> th ) $.
 bitr3di $p |- ( ph -> ( ch <-> th ) ) $=
 ( bicomi bitr2id ) DBACBDFGEH $.
 $}
 ${
 bitrdi.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitrdi.2 $e |- ( ch <-> th ) $.
 bitrdi $p |- ( ph -> ( ps <-> th ) ) $=
 ( wb a1i bitrd ) ABCDECDGAFHI $.
 $}
 ${
 bitr2di.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitr2di.2 $e |- ( ch <-> th ) $.
 bitr2di $p |- ( ph -> ( th <-> ps ) ) $=
 ( bitrdi bicomd ) ABDABCDEFGH $.
 $}
 ${
 bitr4di.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bitr4di.2 $e |- ( th <-> ch ) $.
 bitr4di $p |- ( ph -> ( ps <-> th ) ) $=
 ( bicomi bitrdi ) ABCDEDCFGH $.
 $}
 ${
 bitr4id.2 $e |- ( ps <-> ch ) $.
 bitr4id.1 $e |- ( ph -> ( th <-> ch ) ) $.
 bitr4id $p |- ( ph -> ( ps <-> th ) ) $=
 ( bicomi bitr2di ) ADCBFBCEGH $.
 $}
 ${
 3imtr3.1 $e |- ( ph -> ps ) $.
 3imtr3.2 $e |- ( ph <-> ch ) $.
 3imtr3.3 $e |- ( ps <-> th ) $.
 3imtr3i $p |- ( ch -> th ) $=
 ( sylbir sylib ) CBDCABFEHGI $.
 $}
 ${
 3imtr4.1 $e |- ( ph -> ps ) $.
 3imtr4.2 $e |- ( ch <-> ph ) $.
 3imtr4.3 $e |- ( th <-> ps ) $.
 3imtr4i $p |- ( ch -> th ) $=
 ( sylbi sylibr ) CBDCABFEHGI $.
 $}
 ${
 3imtr3d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3imtr3d.2 $e |- ( ph -> ( ps <-> th ) ) $.
 3imtr3d.3 $e |- ( ph -> ( ch <-> ta ) ) $.
 3imtr3d $p |- ( ph -> ( th -> ta ) ) $=
 ( sylibd sylbird ) ADBEGABCEFHIJ $.
 $}
 ${
 3imtr4d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3imtr4d.2 $e |- ( ph -> ( th <-> ps ) ) $.
 3imtr4d.3 $e |- ( ph -> ( ta <-> ch ) ) $.
 3imtr4d $p |- ( ph -> ( th -> ta ) ) $=
 ( sylibrd sylbid ) ADBEGABCEFHIJ $.
 $}
 ${
 3imtr3g.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3imtr3g.2 $e |- ( ps <-> th ) $.
 3imtr3g.3 $e |- ( ch <-> ta ) $.
 3imtr3g $p |- ( ph -> ( th -> ta ) ) $=
 ( biimtrrid imbitrdi ) ADCEDBACGFIHJ $.
 $}
 ${
 3imtr4g.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3imtr4g.2 $e |- ( th <-> ps ) $.
 3imtr4g.3 $e |- ( ta <-> ch ) $.
 3imtr4g $p |- ( ph -> ( th -> ta ) ) $=
 ( biimtrid imbitrrdi ) ADCEDBACGFIHJ $.
 $}
 ${
 3bitri.1 $e |- ( ph <-> ps ) $.
 3bitri.2 $e |- ( ps <-> ch ) $.
 3bitri.3 $e |- ( ch <-> th ) $.
 3bitri $p |- ( ph <-> th ) $=
 ( bitri ) ABDEBCDFGHH $.
 3bitrri $p |- ( th <-> ph ) $=
 ( bitr2i bitr3i ) DCAGABCEFHI $.
 $}
 ${
 3bitr2i.1 $e |- ( ph <-> ps ) $.
 3bitr2i.2 $e |- ( ch <-> ps ) $.
 3bitr2i.3 $e |- ( ch <-> th ) $.
 3bitr2i $p |- ( ph <-> th ) $=
 ( bitr4i bitri ) ACDABCEFHGI $.
 3bitr2ri $p |- ( th <-> ph ) $=
 ( bitr4i bitr2i ) ACDABCEFHGI $.
 $}
 ${
 3bitr3i.1 $e |- ( ph <-> ps ) $.
 3bitr3i.2 $e |- ( ph <-> ch ) $.
 3bitr3i.3 $e |- ( ps <-> th ) $.
 3bitr3i $p |- ( ch <-> th ) $=
 ( bitr3i bitri ) CBDCABFEHGI $.
 3bitr3ri $p |- ( th <-> ch ) $=
 ( bitr3i ) DBCGBACEFHH $.
 $}
 ${
 3bitr4i.1 $e |- ( ph <-> ps ) $.
 3bitr4i.2 $e |- ( ch <-> ph ) $.
 3bitr4i.3 $e |- ( th <-> ps ) $.
 3bitr4i $p |- ( ch <-> th ) $=
 ( bitr4i bitri ) CADFABDEGHI $.
 3bitr4ri $p |- ( th <-> ch ) $=
 ( bitr4i bitr2i ) CADFABDEGHI $.
 $}
 ${
 3bitrd.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3bitrd.2 $e |- ( ph -> ( ch <-> th ) ) $.
 3bitrd.3 $e |- ( ph -> ( th <-> ta ) ) $.
 3bitrd $p |- ( ph -> ( ps <-> ta ) ) $=
 ( bitrd ) ABDEABCDFGIHI $.
 3bitrrd $p |- ( ph -> ( ta <-> ps ) ) $=
 ( bitr2d bitr3d ) ADEBHABCDFGIJ $.
 $}
 ${
 3bitr2d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3bitr2d.2 $e |- ( ph -> ( th <-> ch ) ) $.
 3bitr2d.3 $e |- ( ph -> ( th <-> ta ) ) $.
 3bitr2d $p |- ( ph -> ( ps <-> ta ) ) $=
 ( bitr4d bitrd ) ABDEABCDFGIHJ $.
 3bitr2rd $p |- ( ph -> ( ta <-> ps ) ) $=
 ( bitr4d bitr2d ) ABDEABCDFGIHJ $.
 $}
 ${
 3bitr3d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3bitr3d.2 $e |- ( ph -> ( ps <-> th ) ) $.
 3bitr3d.3 $e |- ( ph -> ( ch <-> ta ) ) $.
 3bitr3d $p |- ( ph -> ( th <-> ta ) ) $=
 ( bitr3d bitrd ) ADCEABDCGFIHJ $.
 3bitr3rd $p |- ( ph -> ( ta <-> th ) ) $=
 ( bitr3d ) ACEDHABCDFGII $.
 $}
 ${
 3bitr4d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3bitr4d.2 $e |- ( ph -> ( th <-> ps ) ) $.
 3bitr4d.3 $e |- ( ph -> ( ta <-> ch ) ) $.
 3bitr4d $p |- ( ph -> ( th <-> ta ) ) $=
 ( bitr4d bitrd ) ADBEGABCEFHIJ $.
 3bitr4rd $p |- ( ph -> ( ta <-> th ) ) $=
 ( bitr4d ) AEBDAECBHFIGI $.
 $}
 ${
 3bitr3g.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3bitr3g.2 $e |- ( ps <-> th ) $.
 3bitr3g.3 $e |- ( ch <-> ta ) $.
 3bitr3g $p |- ( ph -> ( th <-> ta ) ) $=
 ( bitr3id bitrdi ) ADCEDBACGFIHJ $.
 $}
 ${
 3bitr4g.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3bitr4g.2 $e |- ( th <-> ps ) $.
 3bitr4g.3 $e |- ( ta <-> ch ) $.
 3bitr4g $p |- ( ph -> ( th <-> ta ) ) $=
 ( bitrid bitr4di ) ADCEDBACGFIHJ $.
 $}
 notnotb $p |- ( ph <-> -. -. ph ) $=
 ( wn notnot notnotr impbii ) AABBACADE $.
 con34b $p |- ( ( ph -> ps ) <-> ( -. ps -> -. ph ) ) $=
 ( wi wn con3 con4 impbii ) ABCBDADCABEBAFG $.
 ${
 con4bid.1 $e |- ( ph -> ( -. ps <-> -. ch ) ) $.
 con4bid $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wn biimprd con4d biimpd impcon4bid ) ABCACBABEZCEZDFGAJKDHI $.
 $}
 ${
 notbid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 notbid $p |- ( ph -> ( -. ps <-> -. ch ) ) $=
 ( wn notnotb 3bitr3g con4bid ) ABEZCEZABCIEJEDBFCFGH $.
 $}
 notbi $p |- ( ( ph <-> ps ) <-> ( -. ph <-> -. ps ) ) $=
 ( wb wn id notbid con4bid impbii ) ABCZADBDCZIABIEFJABJEGH $.
 ${
 notbii.1 $e |- ( ph <-> ps ) $.
 notbii $p |- ( -. ph <-> -. ps ) $=
 ( wb wn notbi mpbi ) ABDAEBEDCABFG $.
 $}
 ${
 con4bii.1 $e |- ( -. ph <-> -. ps ) $.
 con4bii $p |- ( ph <-> ps ) $=
 ( wb wn notbi mpbir ) ABDAEBEDCABFG $.
 $}
 ${
 mtbi.1 $e |- -. ph $.
 mtbi.2 $e |- ( ph <-> ps ) $.
 mtbi $p |- -. ps $=
 ( biimpri mto ) BACABDEF $.
 $}
 ${
 mtbir.1 $e |- -. ps $.
 mtbir.2 $e |- ( ph <-> ps ) $.
 mtbir $p |- -. ph $=
 ( bicomi mtbi ) BACABDEF $.
 $}
 ${
 mtbid.min $e |- ( ph -> -. ps ) $.
 mtbid.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mtbid $p |- ( ph -> -. ch ) $=
 ( biimprd mtod ) ACBDABCEFG $.
 $}
 ${
 mtbird.min $e |- ( ph -> -. ch ) $.
 mtbird.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mtbird $p |- ( ph -> -. ps ) $=
 ( biimpd mtod ) ABCDABCEFG $.
 $}
 ${
 mtbii.min $e |- -. ps $.
 mtbii.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mtbii $p |- ( ph -> -. ch ) $=
 ( biimprd mtoi ) ACBDABCEFG $.
 $}
 ${
 mtbiri.min $e |- -. ch $.
 mtbiri.maj $e |- ( ph -> ( ps <-> ch ) ) $.
 mtbiri $p |- ( ph -> -. ps ) $=
 ( biimpd mtoi ) ABCDABCEFG $.
 $}
 ${
 sylnib.1 $e |- ( ph -> -. ps ) $.
 sylnib.2 $e |- ( ps <-> ch ) $.
 sylnib $p |- ( ph -> -. ch ) $=
 ( biimpri nsyl ) ABCDBCEFG $.
 $}
 ${
 sylnibr.1 $e |- ( ph -> -. ps ) $.
 sylnibr.2 $e |- ( ch <-> ps ) $.
 sylnibr $p |- ( ph -> -. ch ) $=
 ( bicomi sylnib ) ABCDCBEFG $.
 $}
 ${
 sylnbi.1 $e |- ( ph <-> ps ) $.
 sylnbi.2 $e |- ( -. ps -> ch ) $.
 sylnbi $p |- ( -. ph -> ch ) $=
 ( wn notbii sylbi ) AFBFCABDGEH $.
 $}
 ${
 sylnbir.1 $e |- ( ps <-> ph ) $.
 sylnbir.2 $e |- ( -. ps -> ch ) $.
 sylnbir $p |- ( -. ph -> ch ) $=
 ( bicomi sylnbi ) ABCBADFEG $.
 $}
 ${
 xchnxbi.1 $e |- ( -. ph <-> ps ) $.
 xchnxbi.2 $e |- ( ph <-> ch ) $.
 xchnxbi $p |- ( -. ch <-> ps ) $=
 ( wn notbii bitr3i ) CFAFBACEGDH $.
 $}
 ${
 xchnxbir.1 $e |- ( -. ph <-> ps ) $.
 xchnxbir.2 $e |- ( ch <-> ph ) $.
 xchnxbir $p |- ( -. ch <-> ps ) $=
 ( bicomi xchnxbi ) ABCDCAEFG $.
 $}
 ${
 xchbinx.1 $e |- ( ph <-> -. ps ) $.
 xchbinx.2 $e |- ( ps <-> ch ) $.
 xchbinx $p |- ( ph <-> -. ch ) $=
 ( wn notbii bitri ) ABFCFDBCEGH $.
 $}
 ${
 xchbinxr.1 $e |- ( ph <-> -. ps ) $.
 xchbinxr.2 $e |- ( ch <-> ps ) $.
 xchbinxr $p |- ( ph <-> -. ch ) $=
 ( bicomi xchbinx ) ABCDCBEFG $.
 $}
 ${
 imbi2i.1 $e |- ( ph <-> ps ) $.
 imbi2i $p |- ( ( ch -> ph ) <-> ( ch -> ps ) ) $=
 ( wb a1i pm5.74i ) CABABECDFG $.
 $}
 ${
 bibi2i.1 $e |- ( ph <-> ps ) $.
 bibi2i $p |- ( ( ch <-> ph ) <-> ( ch <-> ps ) ) $=
 ( wb id bitrdi bitr4di impbii ) CAEZCBEZJCABJFDGKCBAKFDHI $.
 bibi1i $p |- ( ( ph <-> ch ) <-> ( ps <-> ch ) ) $=
 ( wb bicom bibi2i 3bitri ) ACECAECBEBCEACFABCDGCBFH $.
 ${
 bibi12i.2 $e |- ( ch <-> th ) $.
 bibi12i $p |- ( ( ph <-> ch ) <-> ( ps <-> th ) ) $=
 ( wb bibi2i bibi1i bitri ) ACGADGBDGCDAFHABDEIJ $.
 $}
 $}
 ${
 imbid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 imbi2d $p |- ( ph -> ( ( th -> ps ) <-> ( th -> ch ) ) ) $=
 ( wb a1d pm5.74d ) ADBCABCFDEGH $.
 imbi1d $p |- ( ph -> ( ( ps -> th ) <-> ( ch -> th ) ) ) $=
 ( wi biimprd imim1d biimpd impbid ) ABDFCDFACBDABCEGHABCDABCEIHJ $.
 bibi2d $p |- ( ph -> ( ( th <-> ps ) <-> ( th <-> ch ) ) ) $=
 ( wb wi pm5.74i bibi2i pm5.74 3bitr4i pm5.74ri ) ADBFZDCFZADGZABGZFOACGZF
 AMGANGPQOABCEHIADBJADCJKL $.
 bibi1d $p |- ( ph -> ( ( ps <-> th ) <-> ( ch <-> th ) ) ) $=
 ( wb bibi2d bicom 3bitr4g ) ADBFDCFBDFCDFABCDEGBDHCDHI $.
 $}
 ${
 imbi12d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 imbi12d.2 $e |- ( ph -> ( th <-> ta ) ) $.
 imbi12d $p |- ( ph -> ( ( ps -> th ) <-> ( ch -> ta ) ) ) $=
 ( wi imbi1d imbi2d bitrd ) ABDHCDHCEHABCDFIADECGJK $.
 bibi12d $p |- ( ph -> ( ( ps <-> th ) <-> ( ch <-> ta ) ) ) $=
 ( wb bibi1d bibi2d bitrd ) ABDHCDHCEHABCDFIADECGJK $.
 $}
 imbi12 $p |- ( ( ph <-> ps ) ->
 ( ( ch <-> th ) -> ( ( ph -> ch ) <-> ( ps -> th ) ) ) ) $=
 ( wb wi wn simplim simprim imbi12d expi ) ABEZCDEZACFBDFELMGZFGABCDLNHLMIJK
 $.
 imbi1 $p |- ( ( ph <-> ps ) -> ( ( ph -> ch ) <-> ( ps -> ch ) ) ) $=
 ( wb id imbi1d ) ABDZABCGEF $.
 imbi2 $p |- ( ( ph <-> ps ) -> ( ( ch -> ph ) <-> ( ch -> ps ) ) ) $=
 ( wb id imbi2d ) ABDZABCGEF $.
 ${
 imbi1i.1 $e |- ( ph <-> ps ) $.
 imbi1i $p |- ( ( ph -> ch ) <-> ( ps -> ch ) ) $=
 ( wb wi imbi1 ax-mp ) ABEACFBCFEDABCGH $.
 $}
 ${
 imbi12i.1 $e |- ( ph <-> ps ) $.
 imbi12i.2 $e |- ( ch <-> th ) $.
 imbi12i $p |- ( ( ph -> ch ) <-> ( ps -> th ) ) $=
 ( wb wi imbi12 mp2 ) ABGCDGACHBDHGEFABCDIJ $.
 $}
 bibi1 $p |- ( ( ph <-> ps ) -> ( ( ph <-> ch ) <-> ( ps <-> ch ) ) ) $=
 ( wb id bibi1d ) ABDZABCGEF $.
 bitr3 $p |- ( ( ph <-> ps ) -> ( ( ph <-> ch ) -> ( ps <-> ch ) ) ) $=
 ( wb bibi1 biimpd ) ABDACDBCDABCEF $.
 con2bi $p |- ( ( ph <-> -. ps ) <-> ( ps <-> -. ph ) ) $=
 ( wn wb notbi notnotb bibi2i bicom 3bitr2i ) ABCZDACZJCZDKBDBKDAJEBLKBFGKBH
 I $.
 ${
 con2bid.1 $e |- ( ph -> ( ps <-> -. ch ) ) $.
 con2bid $p |- ( ph -> ( ch <-> -. ps ) ) $=
 ( wn wb con2bi sylibr ) ABCEFCBEFDCBGH $.
 $}
 ${
 con1bid.1 $e |- ( ph -> ( -. ps <-> ch ) ) $.
 con1bid $p |- ( ph -> ( -. ch <-> ps ) ) $=
 ( wn bicomd con2bid ) ABCEACBABECDFGF $.
 $}
 ${
 con1bii.1 $e |- ( -. ph <-> ps ) $.
 con1bii $p |- ( -. ps <-> ph ) $=
 ( wn notnotb xchbinx bicomi ) ABDAADBAECFG $.
 $}
 ${
 con2bii.1 $e |- ( ph <-> -. ps ) $.
 con2bii $p |- ( ps <-> -. ph ) $=
 ( wn notnotb xchbinxr ) BBDABECF $.
 $}
 con1b $p |- ( ( -. ph -> ps ) <-> ( -. ps -> ph ) ) $=
 ( wn wi con1 impbii ) ACBDBCADABEBAEF $.
 con2b $p |- ( ( ph -> -. ps ) <-> ( ps -> -. ph ) ) $=
 ( wn wi con2 impbii ) ABCDBACDABEBAEF $.
 biimt $p |- ( ph -> ( ps <-> ( ph -> ps ) ) ) $=
 ( wi ax-1 pm2.27 impbid2 ) ABABCBADABEF $.
 pm5.5 $p |- ( ph -> ( ( ph -> ps ) <-> ps ) ) $=
 ( wi biimt bicomd ) ABABCABDE $.
 ${
 a1bi.1 $e |- ph $.
 a1bi $p |- ( ps <-> ( ph -> ps ) ) $=
 ( wi wb biimt ax-mp ) ABABDECABFG $.
 $}
 ${
 mt2bi.1 $e |- ph $.
 mt2bi $p |- ( -. ps <-> ( ps -> -. ph ) ) $=
 ( wn wi a1bi con2b bitri ) BDZAIEBADEAICFABGH $.
 $}
 mtt $p |- ( -. ph -> ( -. ps <-> ( ps -> ph ) ) ) $=
 ( wn wi biimt con34b bitr4di ) ACZBCZHIDBADHIEBAFG $.
 imnot $p |- ( -. ps -> ( ( ph -> ps ) <-> -. ph ) ) $=
 ( wn wi mtt bicomd ) BCACABDBAEF $.
 pm5.501 $p |- ( ph -> ( ps <-> ( ph <-> ps ) ) ) $=
 ( wb pm5.1im biimp com12 impbid ) ABABCZABDHABABEFG $.
 ibib $p |- ( ( ph -> ps ) <-> ( ph -> ( ph <-> ps ) ) ) $=
 ( wb pm5.501 pm5.74i ) ABABCABDE $.
 ibibr $p |- ( ( ph -> ps ) <-> ( ph -> ( ps <-> ph ) ) ) $=
 ( wb pm5.501 bicom bitrdi pm5.74i ) ABBACZABABCHABDABEFG $.
 ${
 tbt.1 $e |- ph $.
 tbt $p |- ( ps <-> ( ps <-> ph ) ) $=
 ( wb ibibr pm5.74ri ax-mp ) ABBADZDCABHABEFG $.
 $}
 nbn2 $p |- ( -. ph -> ( -. ps <-> ( ph <-> ps ) ) ) $=
 ( wn wb pm5.501 notbi bitr4di ) ACZBCZHIDABDHIEABFG $.
 bibif $p |- ( -. ps -> ( ( ph <-> ps ) <-> -. ph ) ) $=
 ( wn wb nbn2 bicom bitr2di ) BCACBADABDBAEBAFG $.
 ${
 nbn.1 $e |- -. ph $.
 nbn $p |- ( -. ps <-> ( ps <-> ph ) ) $=
 ( wb wn bibif ax-mp bicomi ) BADZBEZAEIJDCBAFGH $.
 $}
 ${
 nbn3.1 $e |- ph $.
 nbn3 $p |- ( -. ps <-> ( ps <-> -. ph ) ) $=
 ( wn notnoti nbn ) ADBACEF $.
 $}
 pm5.21im $p |- ( -. ph -> ( -. ps -> ( ph <-> ps ) ) ) $=
 ( wn wb nbn2 biimpd ) ACBCABDABEF $.
 ${
 2false.1 $e |- -. ph $.
 2false.2 $e |- -. ps $.
 2false $p |- ( ph <-> ps ) $=
 ( wn 2th con4bii ) ABAEBECDFG $.
 $}
 ${
 2falsed.1 $e |- ( ph -> -. ps ) $.
 2falsed.2 $e |- ( ph -> -. ch ) $.
 2falsed $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wn 2thd con4bid ) ABCABFCFDEGH $.
 $}
 ${
 pm5.21ni.1 $e |- ( ph -> ps ) $.
 pm5.21ni.2 $e |- ( ch -> ps ) $.
 pm5.21ni $p |- ( -. ps -> ( ph <-> ch ) ) $=
 ( wn con3i 2falsed ) BFACABDGCBEGH $.
 ${
 pm5.21nii.3 $e |- ( ps -> ( ph <-> ch ) ) $.
 pm5.21nii $p |- ( ph <-> ch ) $=
 ( wb pm5.21ni pm2.61i ) BACGFABCDEHI $.
 $}
 $}
 ${
 pm5.21ndd.1 $e |- ( ph -> ( ch -> ps ) ) $.
 pm5.21ndd.2 $e |- ( ph -> ( th -> ps ) ) $.
 pm5.21ndd.3 $e |- ( ph -> ( ps -> ( ch <-> th ) ) ) $.
 pm5.21ndd $p |- ( ph -> ( ch <-> th ) ) $=
 ( wb wn con3d pm5.21im syl6c pm2.61d ) ABCDHZGABICIDINACBEJADBFJCDKLM $.
 $}
 ${
 bija.1 $e |- ( ph -> ( ps -> ch ) ) $.
 bija.2 $e |- ( -. ph -> ( -. ps -> ch ) ) $.
 bija $p |- ( ( ph <-> ps ) -> ch ) $=
 ( wb biimpr syli wn biimp con3d pm2.61d ) ABFZBCBMACABGDHBIMAICMABABJKEHL
 $.
 $}
 pm5.18 $p |- ( ( ph <-> ps ) <-> -. ( ph <-> -. ps ) ) $=
 ( wb wn pm5.501 con1bid bitr2d nbn2 pm2.61i ) AABCZABDZCZDZCAMBJABLAKEFABEG
 ADZMKJNKLAKHFABHGI $.
 xor3 $p |- ( -. ( ph <-> ps ) <-> ( ph <-> -. ps ) ) $=
 ( wn wb pm5.18 con2bii bicomi ) ABCDZABDZCIHABEFG $.
 nbbn $p |- ( ( -. ph <-> ps ) <-> -. ( ph <-> ps ) ) $=
 ( wn wb pm5.18 notbi xchbinxr ) ACZBDHBCDABDHBEABFG $.
 $( (New usage is discouraged.) $) 
 nbbnOLD $p |- ( ( -. ph <-> ps ) <-> -. ( ph <-> ps ) ) $=
 ( wb wn xor3 con2bi bicom 3bitrri ) ABCDABDCBADZCIBCABEABFBIGH $.
 biass $p |- ( ( ( ph <-> ps ) <-> ch ) <-> ( ph <-> ( ps <-> ch ) ) ) $=
 ( wb pm5.501 bibi1d bitr3d wn nbbn nbn2 bitr3id pm2.61i ) AABDZCDZABCDZDZDA
 ONPABMCABEFAOEGAHZOHZNPRBHZCDQNBCIQSMCABJFKAOJGL $.
 birot $p |- ( ( ph <-> ( ps <-> ch ) ) <-> ( ps <-> ( ch <-> ph ) ) ) $=
 ( wb bicom biass bitri ) ABCDZDHADBCADDAHEBCAFG $.
 biluk $p |- ( ( ph <-> ps ) <-> ( ( ch <-> ps ) <-> ( ph <-> ch ) ) ) $=
 ( wb bicom bibi1i biass bitri mpbi bitr4i ) ABDZCBACDZDZDZCBDLDKCDZMDKNDOBA
 DZCDMKPCABEFBACGHKCMGICBLGJ $.
 pm5.19 $p |- -. ( ph <-> -. ph ) $=
 ( wb wn biid pm5.18 mpbi ) AABAACBCADAAEF $.
 bi2.04 $p |- ( ( ph -> ( ps -> ch ) ) <-> ( ps -> ( ph -> ch ) ) ) $=
 ( wi pm2.04 impbii ) ABCDDBACDDABCEBACEF $.
 pm5.4 $p |- ( ( ph -> ( ph -> ps ) ) <-> ( ph -> ps ) ) $=
 ( wi pm5.5 pm5.74i ) AABCBABDE $.
 imdi $p |- ( ( ph -> ( ps -> ch ) ) <->
 ( ( ph -> ps ) -> ( ph -> ch ) ) ) $=
 ( wi ax-2 pm2.86 impbii ) ABCDDABDACDDABCEABCFG $.
 pm5.41 $p |- ( ( ( ph -> ps ) -> ( ph -> ch ) ) <->
 ( ph -> ( ps -> ch ) ) ) $=
 ( wi imdi bicomi ) ABCDDABDACDDABCEF $.
 imbibi $p |- ( ( ( ph -> ps ) <-> ch ) -> ( ph -> ( ps <-> ch ) ) ) $=
 ( wi wb bitr3 pm5.5 syl11 ) ABDZBEICEBCEAIBCFABGH $.
 $( (New usage is discouraged.) $) 
 imbibiOLD $p |- ( ( ( ph -> ps ) <-> ch ) -> ( ph -> ( ps <-> ch ) ) ) $=
 ( wi wb pm5.4 imbi2 bitr3id pm5.74rd ) ABDZCEZABCJAJDKACDABFJCAGHI $.
 pm4.8 $p |- ( ( ph -> -. ph ) <-> -. ph ) $=
 ( wn wi pm2.01 ax-1 impbii ) AABZCGADGAEF $.
 pm4.81 $p |- ( ( -. ph -> ph ) <-> ph ) $=
 ( wn wi pm2.18 pm2.24 impbii ) ABACAADAAEF $.
 imim21b $p |- ( ( ps -> ph ) ->
 ( ( ( ph -> ch ) -> ( ps -> th ) ) <-> ( ps -> ( ch -> th ) ) ) ) $=
 ( wi bi2.04 wb pm5.5 imbi1d imim2i pm5.74d bitrid ) ACEZBDEEBMDEZEBAEZBCDEZ
 EMBDFOBNPANPGBAMCDACHIJKL $.
 $c /\ $. 
 wa $a wff ( ph /\ ps ) $.
 df-an $a |- ( ( ph /\ ps ) <-> -. ( ph -> -. ps ) ) $.
 pm4.63 $p |- ( -. ( ph -> -. ps ) <-> ( ph /\ ps ) ) $=
 ( wa wn wi df-an bicomi ) ABCABDEDABFG $.
 pm4.67 $p |- ( -. ( -. ph -> -. ps ) <-> ( -. ph /\ ps ) ) $=
 ( wn pm4.63 ) ACBD $.
 imnan $p |- ( ( ph -> -. ps ) <-> -. ( ph /\ ps ) ) $=
 ( wa wn wi df-an con2bii ) ABCABDEABFG $.
 ${
 imnani.1 $e |- -. ( ph /\ ps ) $.
 imnani $p |- ( ph -> -. ps ) $=
 ( wn wi wa imnan mpbir ) ABDEABFDCABGH $.
 $}
 iman $p |- ( ( ph -> ps ) <-> -. ( ph /\ -. ps ) ) $=
 ( wi wn wa notnotb imbi2i imnan bitri ) ABCABDZDZCAJEDBKABFGAJHI $.
 pm3.24 $p |- -. ( ph /\ -. ph ) $=
 ( wi wn wa id iman mpbi ) AABAACDCAEAAFG $.
 annim $p |- ( ( ph /\ -. ps ) <-> -. ( ph -> ps ) ) $=
 ( wi wn wa iman con2bii ) ABCABDEABFG $.
 pm4.61 $p |- ( -. ( ph -> ps ) <-> ( ph /\ -. ps ) ) $=
 ( wn wa wi annim bicomi ) ABCDABECABFG $.
 pm4.65 $p |- ( -. ( -. ph -> ps ) <-> ( -. ph /\ -. ps ) ) $=
 ( wn pm4.61 ) ACBD $.
 ${
 imp.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imp $p |- ( ( ph /\ ps ) -> ch ) $=
 ( wa wn wi df-an impi sylbi ) ABEABFGFCABHABCDIJ $.
 impcom $p |- ( ( ps /\ ph ) -> ch ) $=
 ( com12 imp ) BACABCDEF $.
 $}
 ${
 con3dimp.1 $e |- ( ph -> ( ps -> ch ) ) $.
 con3dimp $p |- ( ( ph /\ -. ch ) -> -. ps ) $=
 ( wn con3d imp ) ACEBEABCDFG $.
 $}
 ${
 mpnanrd.1 $e |- ( ph -> ps ) $.
 mpnanrd.2 $e |- ( ph -> -. ( ps /\ ch ) ) $.
 mpnanrd $p |- ( ph -> -. ch ) $=
 ( wn wa wi imnan sylibr mpd ) ABCFZDABCGFBLHEBCIJK $.
 $}
 ${
 impd.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 impd $p |- ( ph -> ( ( ps /\ ch ) -> th ) ) $=
 ( wa wi com3l imp com12 ) BCFADBCADGABCDEHIJ $.
 impcomd $p |- ( ph -> ( ( ch /\ ps ) -> th ) ) $=
 ( com23 impd ) ACBDABCDEFG $.
 $}
 ${
 ex.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 ex $p |- ( ph -> ( ps -> ch ) ) $=
 ( wn wi wa df-an sylbir expi ) ABCABEFEABGCABHDIJ $.
 expcom $p |- ( ps -> ( ph -> ch ) ) $=
 ( ex com12 ) ABCABCDEF $.
 $}
 ${
 expd.1 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 expdcom $p |- ( ps -> ( ch -> ( ph -> th ) ) ) $=
 ( wi wa com12 ex ) BCADFABCGDEHI $.
 expd $p |- ( ph -> ( ps -> ( ch -> th ) ) ) $=
 ( expdcom com3r ) BCADABCDEFG $.
 $}
 ${
 expcomd.1 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 expcomd $p |- ( ph -> ( ch -> ( ps -> th ) ) ) $=
 ( expd com23 ) ABCDABCDEFG $.
 $}
 ${
 imp31.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 imp31 $p |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $=
 ( wa wi imp ) ABFCDABCDGEHH $.
 imp32 $p |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $=
 ( wa impd imp ) ABCFDABCDEGH $.
 $}
 ${
 exp31.1 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 exp31 $p |- ( ph -> ( ps -> ( ch -> th ) ) ) $=
 ( wi wa ex ) ABCDFABGCDEHH $.
 $}
 ${
 exp32.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 exp32 $p |- ( ph -> ( ps -> ( ch -> th ) ) ) $=
 ( wa ex expd ) ABCDABCFDEGH $.
 $}
 ${
 imp4.1 $e |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $.
 imp4b $p |- ( ( ph /\ ps ) -> ( ( ch /\ th ) -> ta ) ) $=
 ( wa wi imp impd ) ABGCDEABCDEHHFIJ $.
 imp4a $p |- ( ph -> ( ps -> ( ( ch /\ th ) -> ta ) ) ) $=
 ( wa wi imp4b ex ) ABCDGEHABCDEFIJ $.
 imp4c $p |- ( ph -> ( ( ( ps /\ ch ) /\ th ) -> ta ) ) $=
 ( wa wi impd ) ABCGDEABCDEHFII $.
 imp4d $p |- ( ph -> ( ( ps /\ ( ch /\ th ) ) -> ta ) ) $=
 ( wa imp4a impd ) ABCDGEABCDEFHI $.
 imp41 $p |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $=
 ( wa wi imp imp31 ) ABGCDEABCDEHHFIJ $.
 imp42 $p |- ( ( ( ph /\ ( ps /\ ch ) ) /\ th ) -> ta ) $=
 ( wa wi imp32 imp ) ABCGGDEABCDEHFIJ $.
 imp43 $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) -> ta ) $=
 ( wa imp4b imp ) ABGCDGEABCDEFHI $.
 imp44 $p |- ( ( ph /\ ( ( ps /\ ch ) /\ th ) ) -> ta ) $=
 ( wa imp4c imp ) ABCGDGEABCDEFHI $.
 imp45 $p |- ( ( ph /\ ( ps /\ ( ch /\ th ) ) ) -> ta ) $=
 ( wa imp4d imp ) ABCDGGEABCDEFHI $.
 $}
 ${
 exp4b.1 $e |- ( ( ph /\ ps ) -> ( ( ch /\ th ) -> ta ) ) $.
 exp4b $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi wa expd ex ) ABCDEGGABHCDEFIJ $.
 $}
 ${
 exp4a.1 $e |- ( ph -> ( ps -> ( ( ch /\ th ) -> ta ) ) ) $.
 exp4a $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wa wi imp exp4b ) ABCDEABCDGEHFIJ $.
 $}
 ${
 exp4c.1 $e |- ( ph -> ( ( ( ps /\ ch ) /\ th ) -> ta ) ) $.
 exp4c $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi wa expd ) ABCDEGABCHDEFII $.
 $}
 ${
 exp4d.1 $e |- ( ph -> ( ( ps /\ ( ch /\ th ) ) -> ta ) ) $.
 exp4d $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wa expd exp4a ) ABCDEABCDGEFHI $.
 $}
 ${
 exp41.1 $e |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $.
 exp41 $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi wa ex exp31 ) ABCDEGABHCHDEFIJ $.
 $}
 ${
 exp42.1 $e |- ( ( ( ph /\ ( ps /\ ch ) ) /\ th ) -> ta ) $.
 exp42 $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi wa exp31 expd ) ABCDEGABCHDEFIJ $.
 $}
 ${
 exp43.1 $e |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) -> ta ) $.
 exp43 $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wa ex exp4b ) ABCDEABGCDGEFHI $.
 $}
 ${
 exp44.1 $e |- ( ( ph /\ ( ( ps /\ ch ) /\ th ) ) -> ta ) $.
 exp44 $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi wa exp32 expd ) ABCDEGABCHDEFIJ $.
 $}
 ${
 exp45.1 $e |- ( ( ph /\ ( ps /\ ( ch /\ th ) ) ) -> ta ) $.
 exp45 $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wa exp32 exp4a ) ABCDEABCDGEFHI $.
 $}
 ${
 imp5.1 $e |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $.
 imp5d $p |- ( ( ( ph /\ ps ) /\ ch ) -> ( ( th /\ ta ) -> et ) ) $=
 ( wa wi imp31 impd ) ABHCHDEFABCDEFIIGJK $.
 imp5a $p |- ( ph -> ( ps -> ( ch -> ( ( th /\ ta ) -> et ) ) ) ) $=
 ( wa wi imp5d exp31 ) ABCDEHFIABCDEFGJK $.
 imp5g $p |- ( ( ph /\ ps ) -> ( ( ( ch /\ th ) /\ ta ) -> et ) ) $=
 ( wa wi imp4b impd ) ABHCDHEFABCDEFIGJK $.
 imp55 $p |- ( ( ( ph /\ ( ps /\ ( ch /\ th ) ) ) /\ ta ) -> et ) $=
 ( wa wi imp4a imp42 ) ABCDHEFABCDEFIGJK $.
 imp511 $p |- ( ( ph /\ ( ( ps /\ ( ch /\ th ) ) /\ ta ) ) -> et ) $=
 ( wa wi imp4a imp44 ) ABCDHEFABCDEFIGJK $.
 $}
 ${
 exp5c.1 $e |- ( ph -> ( ( ps /\ ch ) -> ( ( th /\ ta ) -> et ) ) ) $.
 exp5c $p |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $=
 ( wi wa exp4a expd ) ABCDEFHHABCIDEFGJK $.
 $}
 ${
 exp5j.1 $e |- ( ph -> ( ( ( ( ps /\ ch ) /\ th ) /\ ta ) -> et ) ) $.
 exp5j $p |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $=
 ( wi wa expd exp4c ) ABCDEFHABCIDIEFGJK $.
 $}
 ${
 exp5l.1 $e |- ( ph -> ( ( ( ps /\ ch ) /\ ( th /\ ta ) ) -> et ) ) $.
 exp5l $p |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $=
 ( wa expd exp5c ) ABCDEFABCHDEHFGIJ $.
 $}
 ${
 exp53.1 $e |- ( ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) /\ ta ) -> et ) $.
 exp53 $p |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $=
 ( wi wa ex exp43 ) ABCDEFHABICDIIEFGJK $.
 $}
 pm3.3 $p |- ( ( ( ph /\ ps ) -> ch ) -> ( ph -> ( ps -> ch ) ) ) $=
 ( wa wi id expd ) ABDCEZABCHFG $.
 pm3.31 $p |- ( ( ph -> ( ps -> ch ) ) -> ( ( ph /\ ps ) -> ch ) ) $=
 ( wi id impd ) ABCDDZABCGEF $.
 impexp $p |- ( ( ( ph /\ ps ) -> ch ) <-> ( ph -> ( ps -> ch ) ) ) $=
 ( wa wi pm3.3 pm3.31 impbii ) ABDCEABCEEABCFABCGH $.
 ${
 impancom.1 $e |- ( ( ph /\ ps ) -> ( ch -> th ) ) $.
 impancom $p |- ( ( ph /\ ch ) -> ( ps -> th ) ) $=
 ( wi ex com23 imp ) ACBDFABCDABCDFEGHI $.
 $}
 ${
 expdimp.1 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 expdimp $p |- ( ( ph /\ ps ) -> ( ch -> th ) ) $=
 ( wi expd imp ) ABCDFABCDEGH $.
 $}
 ${
 expimpd.1 $e |- ( ( ph /\ ps ) -> ( ch -> th ) ) $.
 expimpd $p |- ( ph -> ( ( ps /\ ch ) -> th ) ) $=
 ( wi ex impd ) ABCDABCDFEGH $.
 $}
 ${
 impr.1 $e |- ( ( ph /\ ps ) -> ( ch -> th ) ) $.
 impr $p |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $=
 ( wi ex imp32 ) ABCDABCDFEGH $.
 $}
 ${
 impl.1 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 impl $p |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $=
 ( expd imp31 ) ABCDABCDEFG $.
 $}
 ${
 expr.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 expr $p |- ( ( ph /\ ps ) -> ( ch -> th ) ) $=
 ( wi exp32 imp ) ABCDFABCDEGH $.
 $}
 ${
 expl.1 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 expl $p |- ( ph -> ( ( ps /\ ch ) -> th ) ) $=
 ( exp31 impd ) ABCDABCDEFG $.
 $}
 ${
 ancoms.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 ancoms $p |- ( ( ps /\ ph ) -> ch ) $=
 ( expcom imp ) BACABCDEF $.
 $}
 pm3.22 $p |- ( ( ph /\ ps ) -> ( ps /\ ph ) ) $=
 ( wa id ancoms ) BABACZFDE $.
 ancom $p |- ( ( ph /\ ps ) <-> ( ps /\ ph ) ) $=
 ( wa pm3.22 impbii ) ABCBACABDBADE $.
 ${
 ancomd.1 $e |- ( ph -> ( ps /\ ch ) ) $.
 ancomd $p |- ( ph -> ( ch /\ ps ) ) $=
 ( wa ancom sylib ) ABCECBEDBCFG $.
 $}
 ${
 biancomi.1 $e |- ( ph <-> ( ch /\ ps ) ) $.
 biancomi $p |- ( ph <-> ( ps /\ ch ) ) $=
 ( wa ancom bitr4i ) ACBEBCEDBCFG $.
 $}
 ${
 biancomd.1 $e |- ( ph -> ( ps <-> ( th /\ ch ) ) ) $.
 biancomd $p |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $=
 ( wa ancom bitrdi ) ABDCFCDFEDCGH $.
 $}
 ancomst $p |- ( ( ( ph /\ ps ) -> ch ) <-> ( ( ps /\ ph ) -> ch ) ) $=
 ( wa ancom imbi1i ) ABDBADCABEF $.
 ${
 ancomsd.1 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 ancomsd $p |- ( ph -> ( ( ch /\ ps ) -> th ) ) $=
 ( expcomd impd ) ACBDABCDEFG $.
 $}
 ${
 anasss.1 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 anasss $p |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $=
 ( exp31 imp32 ) ABCDABCDEFG $.
 $}
 ${
 anassrs.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 anassrs $p |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $=
 ( exp32 imp31 ) ABCDABCDEFG $.
 $}
 anass $p |- ( ( ( ph /\ ps ) /\ ch ) <-> ( ph /\ ( ps /\ ch ) ) ) $=
 ( wa id anassrs anasss impbii ) ABDCDZABCDDZABCJJEFABCIIEGH $.
 pm3.2 $p |- ( ph -> ( ps -> ( ph /\ ps ) ) ) $=
 ( wa id ex ) ABABCZFDE $.
 ${
 pm3.2i.1 $e |- ph $.
 pm3.2i.2 $e |- ps $.
 pm3.2i $p |- ( ph /\ ps ) $=
 ( wa pm3.2 mp2 ) ABABECDABFG $.
 $}
 pm3.21 $p |- ( ph -> ( ps -> ( ps /\ ph ) ) ) $=
 ( wa id expcom ) BABACZFDE $.
 pm3.43i $p |- ( ( ph -> ps )
 -> ( ( ph -> ch ) -> ( ph -> ( ps /\ ch ) ) ) ) $=
 ( wa pm3.2 imim3i ) BCBCDABCEF $.
 pm3.43 $p |- ( ( ( ph -> ps ) /\ ( ph -> ch ) )
 -> ( ph -> ( ps /\ ch ) ) ) $=
 ( wi wa pm3.43i imp ) ABDACDABCEDABCFG $.
 dfbi2 $p |- ( ( ph <-> ps ) <-> ( ( ph -> ps ) /\ ( ps -> ph ) ) ) $=
 ( wb wi wn wa dfbi1 df-an bitr4i ) ABCABDZBADZEDEJKFABGJKHI $.
 dfbi $p |- ( ( ( ph <-> ps ) -> ( ( ph -> ps ) /\ ( ps -> ph ) ) )
 /\ ( ( ( ph -> ps ) /\ ( ps -> ph ) ) -> ( ph <-> ps ) ) ) $=
 ( wb wi wa dfbi2 mpbi ) ABCZABDBADEZCHIDIHDEABFHIFG $.
 ${
 biimpa.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 biimpa $p |- ( ( ph /\ ps ) -> ch ) $=
 ( biimpd imp ) ABCABCDEF $.
 biimpar $p |- ( ( ph /\ ch ) -> ps ) $=
 ( biimprd imp ) ACBABCDEF $.
 biimpac $p |- ( ( ps /\ ph ) -> ch ) $=
 ( biimpcd imp ) BACABCDEF $.
 biimparc $p |- ( ( ch /\ ph ) -> ps ) $=
 ( biimprcd imp ) CABABCDEF $.
 $}
 ${
 adantr.1 $e |- ( ph -> ps ) $.
 adantr $p |- ( ( ph /\ ch ) -> ps ) $=
 ( a1d imp ) ACBABCDEF $.
 $}
 ${
 adantl.1 $e |- ( ph -> ps ) $.
 adantl $p |- ( ( ch /\ ph ) -> ps ) $=
 ( adantr ancoms ) ACBABCDEF $.
 $}
 simpl $p |- ( ( ph /\ ps ) -> ph ) $=
 ( id adantr ) AABACD $.
 ${
 simpli.1 $e |- ( ph /\ ps ) $.
 simpli $p |- ph $=
 ( wa simpl ax-mp ) ABDACABEF $.
 $}
 simpr $p |- ( ( ph /\ ps ) -> ps ) $=
 ( id adantl ) BBABCD $.
 ${
 simpri.1 $e |- ( ph /\ ps ) $.
 simpri $p |- ps $=
 ( wa simpr ax-mp ) ABDBCABEF $.
 $}
 ${
 intnan.1 $e |- -. ph $.
 intnan $p |- -. ( ps /\ ph ) $=
 ( wa simpr mto ) BADACBAEF $.
 intnanr $p |- -. ( ph /\ ps ) $=
 ( wa simpl mto ) ABDACABEF $.
 $}
 ${
 intnand.1 $e |- ( ph -> -. ps ) $.
 intnand $p |- ( ph -> -. ( ch /\ ps ) ) $=
 ( wa simpr nsyl ) ABCBEDCBFG $.
 intnanrd $p |- ( ph -> -. ( ps /\ ch ) ) $=
 ( wa simpl nsyl ) ABBCEDBCFG $.
 $}
 ${
 adantld.1 $e |- ( ph -> ( ps -> ch ) ) $.
 adantld $p |- ( ph -> ( ( th /\ ps ) -> ch ) ) $=
 ( wa simpr syl5 ) DBFBACDBGEH $.
 $}
 ${
 adantrd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 adantrd $p |- ( ph -> ( ( ps /\ th ) -> ch ) ) $=
 ( wa simpl syl5 ) BDFBACBDGEH $.
 $}
 pm3.41 $p |- ( ( ph -> ch ) -> ( ( ph /\ ps ) -> ch ) ) $=
 ( wa simpl imim1i ) ABDACABEF $.
 pm3.42 $p |- ( ( ps -> ch ) -> ( ( ph /\ ps ) -> ch ) ) $=
 ( wa simpr imim1i ) ABDBCABEF $.
 ${
 simpld.1 $e |- ( ph -> ( ps /\ ch ) ) $.
 simpld $p |- ( ph -> ps ) $=
 ( wa simpl syl ) ABCEBDBCFG $.
 $}
 ${
 simprd.1 $e |- ( ph -> ( ps /\ ch ) ) $.
 simprd $p |- ( ph -> ch ) $=
 ( ancomd simpld ) ACBABCDEF $.
 $}
 ${
 simplbi.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 simplbi $p |- ( ph -> ps ) $=
 ( wa biimpi simpld ) ABCABCEDFG $.
 $}
 ${
 simprbi.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 simprbi $p |- ( ph -> ch ) $=
 ( wa biimpi simprd ) ABCABCEDFG $.
 $}
 ${
 simplbda.1 $e |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $.
 simprbda $p |- ( ( ph /\ ps ) -> ch ) $=
 ( wa biimpa simpld ) ABFCDABCDFEGH $.
 simplbda $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa biimpa simprd ) ABFCDABCDFEGH $.
 $}
 ${
 simplbi2.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 simplbi2 $p |- ( ps -> ( ch -> ph ) ) $=
 ( wa biimpri ex ) BCAABCEDFG $.
 $}
 simplbi2comt $p |- ( ( ph <-> ( ps /\ ch ) ) -> ( ch -> ( ps -> ph ) ) ) $=
 ( wa wb biimpr expcomd ) ABCDZEBCAAHFG $.
 ${
 simplbi2com.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 simplbi2com $p |- ( ch -> ( ps -> ph ) ) $=
 ( simplbi2 com12 ) BCAABCDEF $.
 $}
 ${
 birani.1 $e |- ( ph <-> ps ) $.
 birani $p |- ( ( ph /\ ch ) -> ps ) $=
 ( biimpi adantr ) ABCABDEF $.
 bilani $p |- ( ( ch /\ ph ) -> ps ) $=
 ( biimpi adantl ) ABCABDEF $.
 biranri $p |- ( ( ps /\ ch ) -> ph ) $=
 ( biimpri adantr ) BACABDEF $.
 bilanri $p |- ( ( ch /\ ps ) -> ph ) $=
 ( biimpri adantl ) BACABDEF $.
 $}
 ${
 simpl2im.1 $e |- ( ph -> ( ps /\ ch ) ) $.
 simpl2im.2 $e |- ( ch -> th ) $.
 simpl2im $p |- ( ph -> th ) $=
 ( simprd syl ) ACDABCEGFH $.
 $}
 ${
 simplbiim.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 simplbiim.2 $e |- ( ch -> th ) $.
 simplbiim $p |- ( ph -> th ) $=
 ( simprbi syl ) ACDABCEGFH $.
 $}
 ${
 impel.1 $e |- ( ph -> ( ps -> ch ) ) $.
 impel.2 $e |- ( th -> ps ) $.
 impel $p |- ( ( ph /\ th ) -> ch ) $=
 ( syl5 imp ) ADCDBACFEGH $.
 $}
 ${
 mpan9.1 $e |- ( ph -> ps ) $.
 mpan9.2 $e |- ( ch -> ( ps -> th ) ) $.
 mpan9 $p |- ( ( ph /\ ch ) -> th ) $=
 ( syl5 impcom ) CADABCDEFGH $.
 $}
 ${
 sylan9.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sylan9.2 $e |- ( th -> ( ch -> ta ) ) $.
 sylan9 $p |- ( ( ph /\ th ) -> ( ps -> ta ) ) $=
 ( wi syl9 imp ) ADBEHABCDEFGIJ $.
 $}
 ${
 sylan9r.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sylan9r.2 $e |- ( th -> ( ch -> ta ) ) $.
 sylan9r $p |- ( ( th /\ ph ) -> ( ps -> ta ) ) $=
 ( wi syl9r imp ) DABEHABCDEFGIJ $.
 $}
 ${
 sylan9bb.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 sylan9bb.2 $e |- ( th -> ( ch <-> ta ) ) $.
 sylan9bb $p |- ( ( ph /\ th ) -> ( ps <-> ta ) ) $=
 ( wa wb adantr adantl bitrd ) ADHBCEABCIDFJDCEIAGKL $.
 $}
 ${
 sylan9bbr.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 sylan9bbr.2 $e |- ( th -> ( ch <-> ta ) ) $.
 sylan9bbr $p |- ( ( th /\ ph ) -> ( ps <-> ta ) ) $=
 ( wb sylan9bb ancoms ) ADBEHABCDEFGIJ $.
 $}
 ${
 jca.1 $e |- ( ph -> ps ) $.
 jca.2 $e |- ( ph -> ch ) $.
 jca $p |- ( ph -> ( ps /\ ch ) ) $=
 ( wa pm3.2 sylc ) ABCBCFDEBCGH $.
 $}
 ${
 jcad.1 $e |- ( ph -> ( ps -> ch ) ) $.
 jcad.2 $e |- ( ph -> ( ps -> th ) ) $.
 jcad $p |- ( ph -> ( ps -> ( ch /\ th ) ) ) $=
 ( wa pm3.2 syl6c ) ABCDCDGEFCDHI $.
 $}
 ${
 jca2.1 $e |- ( ph -> ( ps -> ch ) ) $.
 jca2.2 $e |- ( ps -> th ) $.
 jca2 $p |- ( ph -> ( ps -> ( ch /\ th ) ) ) $=
 ( wi a1i jcad ) ABCDEBDGAFHI $.
 $}
 ${
 jca31.1 $e |- ( ph -> ps ) $.
 jca31.2 $e |- ( ph -> ch ) $.
 jca31.3 $e |- ( ph -> th ) $.
 jca31 $p |- ( ph -> ( ( ps /\ ch ) /\ th ) ) $=
 ( wa jca ) ABCHDABCEFIGI $.
 jca32 $p |- ( ph -> ( ps /\ ( ch /\ th ) ) ) $=
 ( wa jca ) ABCDHEACDFGII $.
 $}
 ${
 jcai.1 $e |- ( ph -> ps ) $.
 jcai.2 $e |- ( ph -> ( ps -> ch ) ) $.
 jcai $p |- ( ph -> ( ps /\ ch ) ) $=
 ( mpd jca ) ABCDABCDEFG $.
 $}
 jcab $p |- ( ( ph -> ( ps /\ ch ) )
 <-> ( ( ph -> ps ) /\ ( ph -> ch ) ) ) $=
 ( wa wi simpl imim2i simpr jca pm3.43 impbii ) ABCDZEZABEZACEZDMNOLBABCFGLC
 ABCHGIABCJK $.
 pm4.76 $p |- ( ( ( ph -> ps ) /\ ( ph -> ch ) ) <->
 ( ph -> ( ps /\ ch ) ) ) $=
 ( wa wi jcab bicomi ) ABCDEABEACEDABCFG $.
 ${
 jctil.1 $e |- ( ph -> ps ) $.
 jctil.2 $e |- ch $.
 jctil $p |- ( ph -> ( ch /\ ps ) ) $=
 ( a1i jca ) ACBCAEFDG $.
 jctir $p |- ( ph -> ( ps /\ ch ) ) $=
 ( a1i jca ) ABCDCAEFG $.
 $}
 ${
 jccir.1 $e |- ( ph -> ps ) $.
 jccir.2 $e |- ( ps -> ch ) $.
 jccir $p |- ( ph -> ( ps /\ ch ) ) $=
 ( syl jca ) ABCDABCDEFG $.
 jccil $p |- ( ph -> ( ch /\ ps ) ) $=
 ( jccir ancomd ) ABCABCDEFG $.
 $}
 ${
 jctl.1 $e |- ps $.
 jctl $p |- ( ph -> ( ps /\ ph ) ) $=
 ( id jctil ) AABADCE $.
 jctr $p |- ( ph -> ( ph /\ ps ) ) $=
 ( id jctir ) AABADCE $.
 $}
 ${
 jctild.1 $e |- ( ph -> ( ps -> ch ) ) $.
 jctild.2 $e |- ( ph -> th ) $.
 jctild $p |- ( ph -> ( ps -> ( th /\ ch ) ) ) $=
 ( a1d jcad ) ABDCADBFGEH $.
 $}
 ${
 jctird.1 $e |- ( ph -> ( ps -> ch ) ) $.
 jctird.2 $e |- ( ph -> th ) $.
 jctird $p |- ( ph -> ( ps -> ( ch /\ th ) ) ) $=
 ( a1d jcad ) ABCDEADBFGH $.
 $}
 iba $p |- ( ph -> ( ps <-> ( ps /\ ph ) ) ) $=
 ( wa pm3.21 simpl impbid1 ) ABBACABDBAEF $.
 ibar $p |- ( ph -> ( ps <-> ( ph /\ ps ) ) ) $=
 ( iba biancomd ) ABABABCD $.
 ${
 biantru.1 $e |- ph $.
 biantru $p |- ( ps <-> ( ps /\ ph ) ) $=
 ( wa wb iba ax-mp ) ABBADECABFG $.
 $}
 ${
 biantrur.1 $e |- ph $.
 biantrur $p |- ( ps <-> ( ph /\ ps ) ) $=
 ( biantru biancomi ) BABABCDE $.
 $}
 ${
 biantrud.1 $e |- ( ph -> ps ) $.
 biantrud $p |- ( ph -> ( ch <-> ( ch /\ ps ) ) ) $=
 ( wa wb iba syl ) ABCCBEFDBCGH $.
 biantrurd $p |- ( ph -> ( ch <-> ( ps /\ ch ) ) ) $=
 ( wa wb ibar syl ) ABCBCEFDBCGH $.
 $}
 ${
 bianfi.1 $e |- -. ph $.
 bianfi $p |- ( ph <-> ( ps /\ ph ) ) $=
 ( wa intnan 2false ) ABADCABCEF $.
 $}
 ${
 bianfd.1 $e |- ( ph -> -. ps ) $.
 bianfd $p |- ( ph -> ( ps <-> ( ps /\ ch ) ) ) $=
 ( wa intnanrd 2falsed ) ABBCEDABCDFG $.
 $}
 ${
 baib.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 baib $p |- ( ps -> ( ph <-> ch ) ) $=
 ( wa ibar bitr4id ) BABCECDBCFG $.
 baibr $p |- ( ps -> ( ch <-> ph ) ) $=
 ( baib bicomd ) BACABCDEF $.
 rbaibr $p |- ( ch -> ( ps <-> ph ) ) $=
 ( biancomi baibr ) ACBACBDEF $.
 rbaib $p |- ( ch -> ( ph <-> ps ) ) $=
 ( rbaibr bicomd ) CBAABCDEF $.
 $}
 ${
 baibd.1 $e |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $.
 baibd $p |- ( ( ph /\ ch ) -> ( ps <-> th ) ) $=
 ( wa ibar bicomd sylan9bb ) ABCDFZCDECDJCDGHI $.
 rbaibd $p |- ( ( ph /\ th ) -> ( ps <-> ch ) ) $=
 ( biancomd baibd ) ABDCABDCEFG $.
 $}
 ${
 bianabs.1 $e |- ( ph -> ( ps <-> ( ph /\ ch ) ) ) $.
 bianabs $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wa ibar bitr4d ) ABACECDACFG $.
 $}
 pm5.44 $p |- ( ( ph -> ps ) -> ( ( ph -> ch ) <->
 ( ph -> ( ps /\ ch ) ) ) ) $=
 ( wa wi jcab baibr ) ABCDEABEACEABCFG $.
 pm5.42 $p |- ( ( ph -> ( ps -> ch ) ) <->
 ( ph -> ( ps -> ( ph /\ ch ) ) ) ) $=
 ( wi wa ibar imbi2d pm5.74i ) ABCDBACEZDACIBACFGH $.
 ancl $p |- ( ( ph -> ps ) -> ( ph -> ( ph /\ ps ) ) ) $=
 ( wa pm3.2 a2i ) ABABCABDE $.
 anclb $p |- ( ( ph -> ps ) <-> ( ph -> ( ph /\ ps ) ) ) $=
 ( wa ibar pm5.74i ) ABABCABDE $.
 ancr $p |- ( ( ph -> ps ) -> ( ph -> ( ps /\ ph ) ) ) $=
 ( wa pm3.21 a2i ) ABBACABDE $.
 ancrb $p |- ( ( ph -> ps ) <-> ( ph -> ( ps /\ ph ) ) ) $=
 ( wa iba pm5.74i ) ABBACABDE $.
 ${
 ancli.1 $e |- ( ph -> ps ) $.
 ancli $p |- ( ph -> ( ph /\ ps ) ) $=
 ( id jca ) AABADCE $.
 $}
 ${
 ancri.1 $e |- ( ph -> ps ) $.
 ancri $p |- ( ph -> ( ps /\ ph ) ) $=
 ( id jca ) ABACADE $.
 $}
 ${
 ancld.1 $e |- ( ph -> ( ps -> ch ) ) $.
 ancld $p |- ( ph -> ( ps -> ( ps /\ ch ) ) ) $=
 ( idd jcad ) ABBCABEDF $.
 $}
 ${
 ancrd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 ancrd $p |- ( ph -> ( ps -> ( ch /\ ps ) ) ) $=
 ( idd jcad ) ABCBDABEF $.
 $}
 ${
 impac.1 $e |- ( ph -> ( ps -> ch ) ) $.
 impac $p |- ( ( ph /\ ps ) -> ( ch /\ ps ) ) $=
 ( wa ancrd imp ) ABCBEABCDFG $.
 $}
 anc2l $p |- ( ( ph -> ( ps -> ch ) ) -> ( ph -> ( ps -> ( ph /\ ch ) ) ) ) $=
 ( wi wa pm5.42 biimpi ) ABCDDABACEDDABCFG $.
 anc2r $p |- ( ( ph -> ( ps -> ch ) ) -> ( ph -> ( ps -> ( ch /\ ph ) ) ) ) $=
 ( wi wa pm3.21 imim2d a2i ) ABCDBCAEZDACIBACFGH $.
 ${
 anc2li.1 $e |- ( ph -> ( ps -> ch ) ) $.
 anc2li $p |- ( ph -> ( ps -> ( ph /\ ch ) ) ) $=
 ( id jctild ) ABCADAEF $.
 $}
 ${
 anc2ri.1 $e |- ( ph -> ( ps -> ch ) ) $.
 anc2ri $p |- ( ph -> ( ps -> ( ch /\ ph ) ) ) $=
 ( id jctird ) ABCADAEF $.
 $}
 pm4.71 $p |- ( ( ph -> ps ) <-> ( ph <-> ( ph /\ ps ) ) ) $=
 ( wa wi wb simpl biantru anclb dfbi2 3bitr4i ) AABCZDZLKADZCABDAKEMLABFGABH
 AKIJ $.
 pm4.71r $p |- ( ( ph -> ps ) <-> ( ph <-> ( ps /\ ph ) ) ) $=
 ( wi wa wb pm4.71 ancom bibi2i bitri ) ABCAABDZEABADZEABFJKAABGHI $.
 ${
 pm4.71i.1 $e |- ( ph -> ps ) $.
 pm4.71i $p |- ( ph <-> ( ph /\ ps ) ) $=
 ( wi wa wb pm4.71 mpbi ) ABDAABEFCABGH $.
 $}
 ${
 pm4.71ri.1 $e |- ( ph -> ps ) $.
 pm4.71ri $p |- ( ph <-> ( ps /\ ph ) ) $=
 ( pm4.71i biancomi ) ABAABCDE $.
 $}
 ${
 pm4.71rd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 pm4.71d $p |- ( ph -> ( ps <-> ( ps /\ ch ) ) ) $=
 ( wi wa wb pm4.71 sylib ) ABCEBBCFGDBCHI $.
 pm4.71rd $p |- ( ph -> ( ps <-> ( ch /\ ps ) ) ) $=
 ( pm4.71d biancomd ) ABCBABCDEF $.
 $}
 ${
 pm4.71da.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 pm4.71da $p |- ( ph -> ( ps <-> ( ps /\ ch ) ) ) $=
 ( biimpd pm4.71d ) ABCABCDEF $.
 $}
 pm4.24 $p |- ( ph <-> ( ph /\ ph ) ) $=
 ( id pm4.71i ) AAABC $.
 anidm $p |- ( ( ph /\ ph ) <-> ph ) $=
 ( wa pm4.24 bicomi ) AAABACD $.
 anidmdbi $p |- ( ( ph -> ( ps /\ ps ) ) <-> ( ph -> ps ) ) $=
 ( wa anidm imbi2i ) BBCBABDE $.
 ${
 anidms.1 $e |- ( ( ph /\ ph ) -> ps ) $.
 anidms $p |- ( ph -> ps ) $=
 ( ex pm2.43i ) ABAABCDE $.
 $}
 imdistan $p |- ( ( ph -> ( ps -> ch ) ) <->
 ( ( ph /\ ps ) -> ( ph /\ ch ) ) ) $=
 ( wi wa pm5.42 impexp bitr4i ) ABCDDABACEZDDABEIDABCFABIGH $.
 ${
 imdistani.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imdistani $p |- ( ( ph /\ ps ) -> ( ph /\ ch ) ) $=
 ( wa anc2li imp ) ABACEABCDFG $.
 $}
 ${
 imdistanri.1 $e |- ( ph -> ( ps -> ch ) ) $.
 imdistanri $p |- ( ( ps /\ ph ) -> ( ch /\ ph ) ) $=
 ( com12 impac ) BACABCDEF $.
 $}
 ${
 imdistand.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 imdistand $p |- ( ph -> ( ( ps /\ ch ) -> ( ps /\ th ) ) ) $=
 ( wi wa imdistan sylib ) ABCDFFBCGBDGFEBCDHI $.
 $}
 ${
 imdistanda.1 $e |- ( ( ph /\ ps ) -> ( ch -> th ) ) $.
 imdistanda $p |- ( ph -> ( ( ps /\ ch ) -> ( ps /\ th ) ) ) $=
 ( wi ex imdistand ) ABCDABCDFEGH $.
 $}
 pm5.3 $p |- ( ( ( ph /\ ps ) -> ch ) <->
 ( ( ph /\ ps ) -> ( ph /\ ch ) ) ) $=
 ( wa simpl biantrurd pm5.74i ) ABDZCACDHACABEFG $.
 pm5.32 $p |- ( ( ph -> ( ps <-> ch ) ) <->
 ( ( ph /\ ps ) <-> ( ph /\ ch ) ) ) $=
 ( wb wi wn wa notbi imbi2i pm5.74 3bitri df-an bibi12i bitr4i ) ABCDZEZABFZ
 EZFZACFZEZFZDZABGZACGZDPAQTDZERUADUCOUFABCHIAQTJRUAHKUDSUEUBABLACLMN $.
 ${
 pm5.32i.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 pm5.32i $p |- ( ( ph /\ ps ) <-> ( ph /\ ch ) ) $=
 ( wb wi wa pm5.32 mpbi ) ABCEFABGACGEDABCHI $.
 pm5.32ri $p |- ( ( ps /\ ph ) <-> ( ch /\ ph ) ) $=
 ( wa pm5.32i ancom 3bitr4i ) ABEACEBAECAEABCDFBAGCAGH $.
 $}
 ${
 bianim.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 bianim.2 $e |- ( ch -> ( ps <-> th ) ) $.
 bianim $p |- ( ph <-> ( th /\ ch ) ) $=
 ( wa pm5.32ri bitri ) ABCGDCGECBDFHI $.
 $}
 ${
 pm5.32d.1 $e |- ( ph -> ( ps -> ( ch <-> th ) ) ) $.
 pm5.32d $p |- ( ph -> ( ( ps /\ ch ) <-> ( ps /\ th ) ) ) $=
 ( wb wi wa pm5.32 sylib ) ABCDFGBCHBDHFEBCDIJ $.
 pm5.32rd $p |- ( ph -> ( ( ch /\ ps ) <-> ( th /\ ps ) ) ) $=
 ( wa pm5.32d ancom 3bitr4g ) ABCFBDFCBFDBFABCDEGCBHDBHI $.
 $}
 ${
 pm5.32da.1 $e |- ( ( ph /\ ps ) -> ( ch <-> th ) ) $.
 pm5.32da $p |- ( ph -> ( ( ps /\ ch ) <-> ( ps /\ th ) ) ) $=
 ( wb ex pm5.32d ) ABCDABCDFEGH $.
 $}
 ${
 bian1d.1 $e |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $.
 bian1d $p |- ( ph -> ( ( ch /\ ps ) <-> ( ch /\ th ) ) ) $=
 ( baibd pm5.32da ) ACBDABCDEFG $.
 $}
 ${
 sylan.1 $e |- ( ph -> ps ) $.
 sylan.2 $e |- ( ( ps /\ ch ) -> th ) $.
 sylan $p |- ( ( ph /\ ch ) -> th ) $=
 ( expcom mpan9 ) ABCDEBCDFGH $.
 $}
 ${
 sylanb.1 $e |- ( ph <-> ps ) $.
 sylanb.2 $e |- ( ( ps /\ ch ) -> th ) $.
 sylanb $p |- ( ( ph /\ ch ) -> th ) $=
 ( biimpi sylan ) ABCDABEGFH $.
 $}
 ${
 sylanbr.1 $e |- ( ps <-> ph ) $.
 sylanbr.2 $e |- ( ( ps /\ ch ) -> th ) $.
 sylanbr $p |- ( ( ph /\ ch ) -> th ) $=
 ( biimpri sylan ) ABCDBAEGFH $.
 $}
 ${
 sylanbrc.1 $e |- ( ph -> ps ) $.
 sylanbrc.2 $e |- ( ph -> ch ) $.
 sylanbrc.3 $e |- ( th <-> ( ps /\ ch ) ) $.
 sylanbrc $p |- ( ph -> th ) $=
 ( wa jca sylibr ) ABCHDABCEFIGJ $.
 $}
 ${
 syl2anc.1 $e |- ( ph -> ps ) $.
 syl2anc.2 $e |- ( ph -> ch ) $.
 syl2anc.3 $e |- ( ( ps /\ ch ) -> th ) $.
 syl2anc $p |- ( ph -> th ) $=
 ( ex sylc ) ABCDEFBCDGHI $.
 $}
 ${
 syl2anc2.1 $e |- ( ph -> ps ) $.
 syl2anc2.2 $e |- ( ps -> ch ) $.
 syl2anc2.3 $e |- ( ( ps /\ ch ) -> th ) $.
 syl2anc2 $p |- ( ph -> th ) $=
 ( syl syl2anc ) ABCDEABCEFHGI $.
 $}
 ${
 sylancl.1 $e |- ( ph -> ps ) $.
 sylancl.2 $e |- ch $.
 sylancl.3 $e |- ( ( ps /\ ch ) -> th ) $.
 sylancl $p |- ( ph -> th ) $=
 ( a1i syl2anc ) ABCDECAFHGI $.
 $}
 ${
 sylancr.1 $e |- ps $.
 sylancr.2 $e |- ( ph -> ch ) $.
 sylancr.3 $e |- ( ( ps /\ ch ) -> th ) $.
 sylancr $p |- ( ph -> th ) $=
 ( a1i syl2anc ) ABCDBAEHFGI $.
 $}
 ${
 sylancom.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 sylancom.2 $e |- ( ( ch /\ ps ) -> th ) $.
 sylancom $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa simpr syl2anc ) ABGCBDEABHFI $.
 $}
 ${
 sylanblc.1 $e |- ( ph -> ps ) $.
 sylanblc.2 $e |- ch $.
 sylanblc.3 $e |- ( ( ps /\ ch ) <-> th ) $.
 sylanblc $p |- ( ph -> th ) $=
 ( wa biimpi sylancl ) ABCDEFBCHDGIJ $.
 $}
 ${
 sylanblrc.1 $e |- ( ph -> ps ) $.
 sylanblrc.2 $e |- ch $.
 sylanblrc.3 $e |- ( th <-> ( ps /\ ch ) ) $.
 sylanblrc $p |- ( ph -> th ) $=
 ( a1i sylanbrc ) ABCDECAFHGI $.
 $}
 ${
 syldan.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 syldan.2 $e |- ( ( ph /\ ch ) -> th ) $.
 syldan $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa simpl syl2anc ) ABGACDABHEFI $.
 $}
 ${
 sylbida.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 sylbida.2 $e |- ( ( ph /\ ch ) -> th ) $.
 sylbida $p |- ( ( ph /\ ps ) -> th ) $=
 ( biimpa syldan ) ABCDABCEGFH $.
 $}
 ${
 sylan2.1 $e |- ( ph -> ch ) $.
 sylan2.2 $e |- ( ( ps /\ ch ) -> th ) $.
 sylan2 $p |- ( ( ps /\ ph ) -> th ) $=
 ( adantl syldan ) BACDACBEGFH $.
 $}
 ${
 sylan2b.1 $e |- ( ph <-> ch ) $.
 sylan2b.2 $e |- ( ( ps /\ ch ) -> th ) $.
 sylan2b $p |- ( ( ps /\ ph ) -> th ) $=
 ( biimpi sylan2 ) ABCDACEGFH $.
 $}
 ${
 sylan2br.1 $e |- ( ch <-> ph ) $.
 sylan2br.2 $e |- ( ( ps /\ ch ) -> th ) $.
 sylan2br $p |- ( ( ps /\ ph ) -> th ) $=
 ( biimpri sylan2 ) ABCDCAEGFH $.
 $}
 ${
 syl2an.1 $e |- ( ph -> ps ) $.
 syl2an.2 $e |- ( ta -> ch ) $.
 syl2an.3 $e |- ( ( ps /\ ch ) -> th ) $.
 syl2an $p |- ( ( ph /\ ta ) -> th ) $=
 ( sylan sylan2 ) EACDGABCDFHIJ $.
 syl2anr $p |- ( ( ta /\ ph ) -> th ) $=
 ( syl2an ancoms ) AEDABCDEFGHIJ $.
 $}
 ${
 syl2anb.1 $e |- ( ph <-> ps ) $.
 syl2anb.2 $e |- ( ta <-> ch ) $.
 syl2anb.3 $e |- ( ( ps /\ ch ) -> th ) $.
 syl2anb $p |- ( ( ph /\ ta ) -> th ) $=
 ( sylanb sylan2b ) EACDGABCDFHIJ $.
 $}
 ${
 syl2anbr.1 $e |- ( ps <-> ph ) $.
 syl2anbr.2 $e |- ( ch <-> ta ) $.
 syl2anbr.3 $e |- ( ( ps /\ ch ) -> th ) $.
 syl2anbr $p |- ( ( ph /\ ta ) -> th ) $=
 ( sylanbr sylan2br ) EACDGABCDFHIJ $.
 $}
 ${
 sylancb.1 $e |- ( ph <-> ps ) $.
 sylancb.2 $e |- ( ph <-> ch ) $.
 sylancb.3 $e |- ( ( ps /\ ch ) -> th ) $.
 sylancb $p |- ( ph -> th ) $=
 ( syl2anb anidms ) ADABCDAEFGHI $.
 $}
 ${
 sylancbr.1 $e |- ( ps <-> ph ) $.
 sylancbr.2 $e |- ( ch <-> ph ) $.
 sylancbr.3 $e |- ( ( ps /\ ch ) -> th ) $.
 sylancbr $p |- ( ph -> th ) $=
 ( syl2anbr anidms ) ADABCDAEFGHI $.
 $}
 ${
 syldanl.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 syldanl.2 $e |- ( ( ( ph /\ ch ) /\ th ) -> ta ) $.
 syldanl $p |- ( ( ( ph /\ ps ) /\ th ) -> ta ) $=
 ( wa ex imdistani sylan ) ABHACHDEABCABCFIJGK $.
 $}
 ${
 syland.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syland.2 $e |- ( ph -> ( ( ch /\ th ) -> ta ) ) $.
 syland $p |- ( ph -> ( ( ps /\ th ) -> ta ) ) $=
 ( wi expd syld impd ) ABDEABCDEHFACDEGIJK $.
 $}
 ${
 sylani.1 $e |- ( ph -> ch ) $.
 sylani.2 $e |- ( ps -> ( ( ch /\ th ) -> ta ) ) $.
 sylani $p |- ( ps -> ( ( ph /\ th ) -> ta ) ) $=
 ( wi a1i syland ) BACDEACHBFIGJ $.
 $}
 ${
 sylan2d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sylan2d.2 $e |- ( ph -> ( ( th /\ ch ) -> ta ) ) $.
 sylan2d $p |- ( ph -> ( ( th /\ ps ) -> ta ) ) $=
 ( ancomsd syland ) ABDEABCDEFADCEGHIH $.
 $}
 ${
 sylan2i.1 $e |- ( ph -> th ) $.
 sylan2i.2 $e |- ( ps -> ( ( ch /\ th ) -> ta ) ) $.
 sylan2i $p |- ( ps -> ( ( ch /\ ph ) -> ta ) ) $=
 ( wi a1i sylan2d ) BADCEADHBFIGJ $.
 $}
 ${
 syl2ani.1 $e |- ( ph -> ch ) $.
 syl2ani.2 $e |- ( et -> th ) $.
 syl2ani.3 $e |- ( ps -> ( ( ch /\ th ) -> ta ) ) $.
 syl2ani $p |- ( ps -> ( ( ph /\ et ) -> ta ) ) $=
 ( sylan2i sylani ) ABCFEGFBCDEHIJK $.
 $}
 ${
 syl2and.1 $e |- ( ph -> ( ps -> ch ) ) $.
 syl2and.2 $e |- ( ph -> ( th -> ta ) ) $.
 syl2and.3 $e |- ( ph -> ( ( ch /\ ta ) -> et ) ) $.
 syl2and $p |- ( ph -> ( ( ps /\ th ) -> et ) ) $=
 ( sylan2d syland ) ABCDFGADECFHIJK $.
 $}
 ${
 anim12d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 anim12d.2 $e |- ( ph -> ( th -> ta ) ) $.
 anim12d $p |- ( ph -> ( ( ps /\ th ) -> ( ch /\ ta ) ) ) $=
 ( wa idd syl2and ) ABCDECEHZFGAKIJ $.
 $}
 ${
 anim12d1.1 $e |- ( ph -> ( ps -> ch ) ) $.
 anim12d1.2 $e |- ( th -> ta ) $.
 anim12d1 $p |- ( ph -> ( ( ps /\ th ) -> ( ch /\ ta ) ) ) $=
 ( wi a1i anim12d ) ABCDEFDEHAGIJ $.
 $}
 ${
 anim1d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 anim1d $p |- ( ph -> ( ( ps /\ th ) -> ( ch /\ th ) ) ) $=
 ( idd anim12d ) ABCDDEADFG $.
 anim2d $p |- ( ph -> ( ( th /\ ps ) -> ( th /\ ch ) ) ) $=
 ( idd anim12d ) ADDBCADFEG $.
 $}
 ${
 anim12i.1 $e |- ( ph -> ps ) $.
 anim12i.2 $e |- ( ch -> th ) $.
 anim12i $p |- ( ( ph /\ ch ) -> ( ps /\ th ) ) $=
 ( wa id syl2an ) ABDBDGZCEFJHI $.
 anim12ci $p |- ( ( ph /\ ch ) -> ( th /\ ps ) ) $=
 ( wa anim12i ancoms ) CADBGCDABFEHI $.
 $}
 ${
 anim1i.1 $e |- ( ph -> ps ) $.
 anim1i $p |- ( ( ph /\ ch ) -> ( ps /\ ch ) ) $=
 ( id anim12i ) ABCCDCEF $.
 anim1ci $p |- ( ( ph /\ ch ) -> ( ch /\ ps ) ) $=
 ( id anim12ci ) ABCCDCEF $.
 anim2i $p |- ( ( ch /\ ph ) -> ( ch /\ ps ) ) $=
 ( id anim12i ) CCABCEDF $.
 $}
 ${
 anim12ii.1 $e |- ( ph -> ( ps -> ch ) ) $.
 anim12ii.2 $e |- ( th -> ( ps -> ta ) ) $.
 anim12ii $p |- ( ( ph /\ th ) -> ( ps -> ( ch /\ ta ) ) ) $=
 ( wi wa pm3.43 syl2an ) ABCHBEHBCEIHDFGBCEJK $.
 $}
 ${
 anim12dan.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 anim12dan.2 $e |- ( ( ph /\ th ) -> ta ) $.
 anim12dan $p |- ( ( ph /\ ( ps /\ th ) ) -> ( ch /\ ta ) ) $=
 ( wa ex anim12d imp ) ABDHCEHABCDEABCFIADEGIJK $.
 $}
 ${
 im2an9.1 $e |- ( ph -> ( ps -> ch ) ) $.
 im2an9.2 $e |- ( th -> ( ta -> et ) ) $.
 im2anan9 $p |- ( ( ph /\ th ) -> ( ( ps /\ ta ) -> ( ch /\ et ) ) ) $=
 ( wa adantrd adantld anim12ii ) ABEICDFABCEGJDEFBHKL $.
 im2anan9r $p |- ( ( th /\ ph ) -> ( ( ps /\ ta ) -> ( ch /\ et ) ) ) $=
 ( wa wi im2anan9 ancoms ) ADBEICFIJABCDEFGHKL $.
 $}
 pm3.45 $p |- ( ( ph -> ps ) -> ( ( ph /\ ch ) -> ( ps /\ ch ) ) ) $=
 ( wi id anim1d ) ABDZABCGEF $.
 ${
 anbi.1 $e |- ( ph <-> ps ) $.
 anbi2i $p |- ( ( ch /\ ph ) <-> ( ch /\ ps ) ) $=
 ( wb a1i pm5.32i ) CABABECDFG $.
 anbi1i $p |- ( ( ph /\ ch ) <-> ( ps /\ ch ) ) $=
 ( wb a1i pm5.32ri ) CABABECDFG $.
 anbi2ci $p |- ( ( ph /\ ch ) <-> ( ch /\ ps ) ) $=
 ( wa anbi1i biancomi ) ACECBABCDFG $.
 anbi1ci $p |- ( ( ch /\ ph ) <-> ( ps /\ ch ) ) $=
 ( wa anbi2i biancomi ) CAEBCABCDFG $.
 $}
 ${
 bianbi.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 bianbi.2 $e |- ( ps <-> th ) $.
 bianbi $p |- ( ph <-> ( th /\ ch ) ) $=
 ( wa anbi1i bitri ) ABCGDCGEBDCFHI $.
 $}
 ${
 anbi12.1 $e |- ( ph <-> ps ) $.
 anbi12.2 $e |- ( ch <-> th ) $.
 anbi12i $p |- ( ( ph /\ ch ) <-> ( ps /\ th ) ) $=
 ( wa anbi2i bianbi ) ACGADBCDAFHEI $.
 anbi12ci $p |- ( ( ph /\ ch ) <-> ( th /\ ps ) ) $=
 ( wa anbi12i biancomi ) ACGDBABCDEFHI $.
 $}
 ${
 anbid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 anbi2d $p |- ( ph -> ( ( th /\ ps ) <-> ( th /\ ch ) ) ) $=
 ( wb a1d pm5.32d ) ADBCABCFDEGH $.
 anbi1d $p |- ( ph -> ( ( ps /\ th ) <-> ( ch /\ th ) ) ) $=
 ( wb a1d pm5.32rd ) ADBCABCFDEGH $.
 $}
 ${
 anbi12d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 anbi12d.2 $e |- ( ph -> ( th <-> ta ) ) $.
 anbi12d $p |- ( ph -> ( ( ps /\ th ) <-> ( ch /\ ta ) ) ) $=
 ( wa anbi1d anbi2d bitrd ) ABDHCDHCEHABCDFIADECGJK $.
 $}
 anbi1 $p |- ( ( ph <-> ps ) -> ( ( ph /\ ch ) <-> ( ps /\ ch ) ) ) $=
 ( wb id anbi1d ) ABDZABCGEF $.
 anbi2 $p |- ( ( ph <-> ps ) -> ( ( ch /\ ph ) <-> ( ch /\ ps ) ) ) $=
 ( wb id anbi2d ) ABDZABCGEF $.
 ${
 anbi1cd.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 anbi1cd $p |- ( ph -> ( ( th /\ ps ) <-> ( ch /\ th ) ) ) $=
 ( wa anbi2d biancomd ) ADBFCDABCDEGH $.
 $}
 an2anr $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) <->
 ( ( ps /\ ph ) /\ ( th /\ ch ) ) ) $=
 ( wa ancom anbi12i ) ABEBAECDEDCEABFCDFG $.
 pm4.38 $p |- ( ( ( ph <-> ch ) /\ ( ps <-> th ) ) ->
 ( ( ph /\ ps ) <-> ( ch /\ th ) ) ) $=
 ( wb wa simpl simpr anbi12d ) ACEZBDEZFACBDJKGJKHI $.
 ${
 bi2an9.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bi2an9.2 $e |- ( th -> ( ta <-> et ) ) $.
 bi2anan9 $p |- ( ( ph /\ th ) -> ( ( ps /\ ta ) <-> ( ch /\ et ) ) ) $=
 ( wb wa pm4.38 syl2an ) ABCIEFIBEJCFJIDGHBECFKL $.
 bi2anan9r $p |- ( ( th /\ ph ) -> ( ( ps /\ ta ) <-> ( ch /\ et ) ) ) $=
 ( wa wb bi2anan9 ancoms ) ADBEICFIJABCDEFGHKL $.
 bi2bian9 $p |- ( ( ph /\ th ) -> ( ( ps <-> ta ) <-> ( ch <-> et ) ) ) $=
 ( wa wb adantr adantl bibi12d ) ADIBCEFABCJDGKDEFJAHLM $.
 $}
 ${
 anbiim.1 $e |- ( ph -> ( ch -> th ) ) $.
 anbiim.2 $e |- ( ps -> ( th -> ch ) ) $.
 anbiim $p |- ( ( ph /\ ps ) -> ( ch <-> th ) ) $=
 ( wb impbid21d impcom ) BACDGBACDEFHI $.
 $( (New usage is discouraged.) $) 
 anbiimOLD $p |- ( ( ph /\ ps ) -> ( ch <-> th ) ) $=
 ( wa wi adantr adantl impbid ) ABGCDACDHBEIBDCHAFJK $.
 $}
 ${
 bianass.1 $e |- ( ph <-> ( ps /\ ch ) ) $.
 bianass $p |- ( ( et /\ ph ) <-> ( ( et /\ ps ) /\ ch ) ) $=
 ( wa anbi2i anass bitr4i ) DAFDBCFZFDBFCFAJDEGDBCHI $.
 bianassc $p |- ( ( et /\ ph ) <-> ( ( ps /\ et ) /\ ch ) ) $=
 ( wa bianass ancom bianbi ) DAFDBFCBDFABCDEGDBHI $.
 $}
 an21 $p |- ( ( ( ph /\ ps ) /\ ch ) <-> ( ps /\ ( ph /\ ch ) ) ) $=
 ( wa biid bianassc bicomi ) BACDZDABDCDHACBHEFG $.
 an12 $p |- ( ( ph /\ ( ps /\ ch ) ) <-> ( ps /\ ( ph /\ ch ) ) ) $=
 ( wa ancom bianass biancomi ) ABCDZDBACDHCBABCEFG $.
 an32 $p |- ( ( ( ph /\ ps ) /\ ch ) <-> ( ( ph /\ ch ) /\ ps ) ) $=
 ( wa an21 biancomi ) ABDCDACDBABCEF $.
 an13 $p |- ( ( ph /\ ( ps /\ ch ) ) <-> ( ch /\ ( ps /\ ph ) ) ) $=
 ( wa an21 ancom bitr3i ) ABCDDBADZCDCHDBACEHCFG $.
 an31 $p |- ( ( ( ph /\ ps ) /\ ch ) <-> ( ( ch /\ ps ) /\ ph ) ) $=
 ( wa an13 anass 3bitr4i ) ABCDDCBADDABDCDCBDADABCEABCFCBAFG $.
 ${
 an12s.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 an12s $p |- ( ( ps /\ ( ph /\ ch ) ) -> th ) $=
 ( wa an12 sylbi ) BACFFABCFFDBACGEH $.
 ancom2s $p |- ( ( ph /\ ( ch /\ ps ) ) -> th ) $=
 ( wa pm3.22 sylan2 ) CBFABCFDCBGEH $.
 an13s $p |- ( ( ch /\ ( ps /\ ph ) ) -> th ) $=
 ( exp32 com13 imp32 ) CBADABCDABCDEFGH $.
 $}
 ${
 an32s.1 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 an32s $p |- ( ( ( ph /\ ch ) /\ ps ) -> th ) $=
 ( wa an32 sylbi ) ACFBFABFCFDACBGEH $.
 ancom1s $p |- ( ( ( ps /\ ph ) /\ ch ) -> th ) $=
 ( wa pm3.22 sylan ) BAFABFCDBAGEH $.
 an31s $p |- ( ( ( ch /\ ps ) /\ ph ) -> th ) $=
 ( exp31 com13 imp31 ) CBADABCDABCDEFGH $.
 $}
 ${
 anass1rs.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 anass1rs $p |- ( ( ( ph /\ ch ) /\ ps ) -> th ) $=
 ( anassrs an32s ) ABCDABCDEFG $.
 $}
 an4 $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) <->
 ( ( ph /\ ch ) /\ ( ps /\ th ) ) ) $=
 ( wa anass an12 bianass bitri ) ABECDEZEABJEZEACEBDEZEABJFKCLABCDGHI $.
 an42 $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) <->
 ( ( ph /\ ch ) /\ ( th /\ ps ) ) ) $=
 ( wa an4 ancom anbi2i bitri ) ABECDEEACEZBDEZEJDBEZEABCDFKLJBDGHI $.
 an43 $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) <->
 ( ( ph /\ th ) /\ ( ps /\ ch ) ) ) $=
 ( wa an42 bicomi ) ADEBCEEABECDEEADBCFG $.
 an3 $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) -> ( ph /\ th ) ) $=
 ( wa an43 simplbi ) ABECDEEADEBCEABCDFG $.
 ${
 an4s.1 $e |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) -> ta ) $.
 an4s $p |- ( ( ( ph /\ ch ) /\ ( ps /\ th ) ) -> ta ) $=
 ( wa an4 sylbi ) ACGBDGGABGCDGGEACBDHFI $.
 $}
 ${
 an41r3s.1 $e |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) -> ta ) $.
 an42s $p |- ( ( ( ph /\ ch ) /\ ( th /\ ps ) ) -> ta ) $=
 ( wa an4s ancom2s ) ACGBDEABCDEFHI $.
 $}
 anabs1 $p |- ( ( ( ph /\ ps ) /\ ph ) <-> ( ph /\ ps ) ) $=
 ( wa simpl pm4.71i bicomi ) ABCZGACGAABDEF $.
 anabs5 $p |- ( ( ph /\ ( ph /\ ps ) ) <-> ( ph /\ ps ) ) $=
 ( wa ibar bicomd pm5.32i ) AABCZBABGABDEF $.
 anabs7 $p |- ( ( ps /\ ( ph /\ ps ) ) <-> ( ph /\ ps ) ) $=
 ( wa simpr pm4.71ri bicomi ) ABCZBGCGBABDEF $.
 ${
 anabsan.1 $e |- ( ( ( ph /\ ph ) /\ ps ) -> ch ) $.
 anabsan $p |- ( ( ph /\ ps ) -> ch ) $=
 ( wa pm4.24 sylanb ) AAAEBCAFDG $.
 $}
 ${
 anabss1.1 $e |- ( ( ( ph /\ ps ) /\ ph ) -> ch ) $.
 anabss1 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( an32s anabsan ) ABCABACDEF $.
 $}
 ${
 anabss4.1 $e |- ( ( ( ps /\ ph ) /\ ps ) -> ch ) $.
 anabss4 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( anabss1 ancoms ) BACBACDEF $.
 $}
 ${
 anabss5.1 $e |- ( ( ph /\ ( ph /\ ps ) ) -> ch ) $.
 anabss5 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( anassrs anabsan ) ABCAABCDEF $.
 $}
 ${
 anabsi5.1 $e |- ( ph -> ( ( ph /\ ps ) -> ch ) ) $.
 anabsi5 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( wa simpl mpcom ) AABECABFDG $.
 $}
 ${
 anabsi6.1 $e |- ( ph -> ( ( ps /\ ph ) -> ch ) ) $.
 anabsi6 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( ancomsd anabsi5 ) ABCABACDEF $.
 $}
 ${
 anabsi7.1 $e |- ( ps -> ( ( ph /\ ps ) -> ch ) ) $.
 anabsi7 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( anabsi6 ancoms ) BACBACDEF $.
 $}
 ${
 anabsi8.1 $e |- ( ps -> ( ( ps /\ ph ) -> ch ) ) $.
 anabsi8 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( anabsi5 ancoms ) BACBACDEF $.
 $}
 ${
 anabss7.1 $e |- ( ( ps /\ ( ph /\ ps ) ) -> ch ) $.
 anabss7 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( anassrs anabss4 ) ABCBABCDEF $.
 $}
 ${
 anabsan2.1 $e |- ( ( ph /\ ( ps /\ ps ) ) -> ch ) $.
 anabsan2 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( an12s anabss7 ) ABCABBCDEF $.
 $}
 ${
 anabss3.1 $e |- ( ( ( ph /\ ps ) /\ ps ) -> ch ) $.
 anabss3 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( anasss anabsan2 ) ABCABBCDEF $.
 $}
 anandi $p |- ( ( ph /\ ( ps /\ ch ) ) <->
 ( ( ph /\ ps ) /\ ( ph /\ ch ) ) ) $=
 ( wa anidm anbi1i an4 bitr3i ) ABCDZDAADZIDABDACDDJAIAEFAABCGH $.
 anandir $p |- ( ( ( ph /\ ps ) /\ ch ) <->
 ( ( ph /\ ch ) /\ ( ps /\ ch ) ) ) $=
 ( wa anidm anbi2i an4 bitr3i ) ABDZCDICCDZDACDBCDDJCICEFABCCGH $.
 ${
 anandis.1 $e |- ( ( ( ph /\ ps ) /\ ( ph /\ ch ) ) -> ta ) $.
 anandis $p |- ( ( ph /\ ( ps /\ ch ) ) -> ta ) $=
 ( wa an4s anabsan ) ABCFDABACDEGH $.
 $}
 ${
 anandirs.1 $e |- ( ( ( ph /\ ch ) /\ ( ps /\ ch ) ) -> ta ) $.
 anandirs $p |- ( ( ( ph /\ ps ) /\ ch ) -> ta ) $=
 ( wa an4s anabsan2 ) ABFCDACBCDEGH $.
 $}
 ${
 sylanl1.1 $e |- ( ph -> ps ) $.
 sylanl1.2 $e |- ( ( ( ps /\ ch ) /\ th ) -> ta ) $.
 sylanl1 $p |- ( ( ( ph /\ ch ) /\ th ) -> ta ) $=
 ( wa anim1i sylan ) ACHBCHDEABCFIGJ $.
 $}
 ${
 sylanl2.1 $e |- ( ph -> ch ) $.
 sylanl2.2 $e |- ( ( ( ps /\ ch ) /\ th ) -> ta ) $.
 sylanl2 $p |- ( ( ( ps /\ ph ) /\ th ) -> ta ) $=
 ( adantl syldanl ) BACDEACBFHGI $.
 $}
 ${
 sylanr1.1 $e |- ( ph -> ch ) $.
 sylanr1.2 $e |- ( ( ps /\ ( ch /\ th ) ) -> ta ) $.
 sylanr1 $p |- ( ( ps /\ ( ph /\ th ) ) -> ta ) $=
 ( wa anim1i sylan2 ) ADHBCDHEACDFIGJ $.
 $}
 ${
 sylanr2.1 $e |- ( ph -> th ) $.
 sylanr2.2 $e |- ( ( ps /\ ( ch /\ th ) ) -> ta ) $.
 sylanr2 $p |- ( ( ps /\ ( ch /\ ph ) ) -> ta ) $=
 ( wa anim2i sylan2 ) CAHBCDHEADCFIGJ $.
 $}
 ${
 syl6an.1 $e |- ( ph -> ps ) $.
 syl6an.2 $e |- ( ph -> ( ch -> th ) ) $.
 syl6an.3 $e |- ( ( ps /\ th ) -> ta ) $.
 syl6an $p |- ( ph -> ( ch -> ta ) ) $=
 ( ex sylsyld ) ABCDEFGBDEHIJ $.
 $}
 ${
 syl2an2r.1 $e |- ( ph -> ps ) $.
 syl2an2r.2 $e |- ( ( ph /\ ch ) -> th ) $.
 syl2an2r.3 $e |- ( ( ps /\ th ) -> ta ) $.
 syl2an2r $p |- ( ( ph /\ ch ) -> ta ) $=
 ( sylan syldan ) ACDEGABDEFHIJ $.
 $}
 ${
 syl2an2.1 $e |- ( ph -> ps ) $.
 syl2an2.2 $e |- ( ( ch /\ ph ) -> th ) $.
 syl2an2.3 $e |- ( ( ps /\ th ) -> ta ) $.
 syl2an2 $p |- ( ( ch /\ ph ) -> ta ) $=
 ( wa adantl syl2anc ) CAIBDEABCFJGHK $.
 $}
 ${
 mpdan.1 $e |- ( ph -> ps ) $.
 mpdan.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 mpdan $p |- ( ph -> ch ) $=
 ( id syl2anc ) AABCAFDEG $.
 $}
 ${
 mpancom.1 $e |- ( ps -> ph ) $.
 mpancom.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 mpancom $p |- ( ps -> ch ) $=
 ( id syl2anc ) BABCDBFEG $.
 $}
 ${
 mpidan.1 $e |- ( ph -> ch ) $.
 mpidan.2 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 mpidan $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa adantr mpdan ) ABGCDACBEHFI $.
 $}
 ${
 mpan.1 $e |- ph $.
 mpan.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 mpan $p |- ( ps -> ch ) $=
 ( a1i mpancom ) ABCABDFEG $.
 $}
 ${
 mpan2.1 $e |- ps $.
 mpan2.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 mpan2 $p |- ( ph -> ch ) $=
 ( a1i mpdan ) ABCBADFEG $.
 $}
 ${
 mp2an.1 $e |- ph $.
 mp2an.2 $e |- ps $.
 mp2an.3 $e |- ( ( ph /\ ps ) -> ch ) $.
 mp2an $p |- ch $=
 ( mpan ax-mp ) BCEABCDFGH $.
 $}
 ${
 mp4an.1 $e |- ph $.
 mp4an.2 $e |- ps $.
 mp4an.3 $e |- ch $.
 mp4an.4 $e |- th $.
 mp4an.5 $e |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) ) -> ta ) $.
 mp4an $p |- ta $=
 ( wa pm3.2i mp2an ) ABKCDKEABFGLCDHILJM $.
 $}
 ${
 mpan2d.1 $e |- ( ph -> ch ) $.
 mpan2d.2 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 mpan2d $p |- ( ph -> ( ps -> th ) ) $=
 ( expd mpid ) ABCDEABCDFGH $.
 $}
 ${
 mpand.1 $e |- ( ph -> ps ) $.
 mpand.2 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 mpand $p |- ( ph -> ( ch -> th ) ) $=
 ( ancomsd mpan2d ) ACBDEABCDFGH $.
 $}
 ${
 mpani.1 $e |- ps $.
 mpani.2 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 mpani $p |- ( ph -> ( ch -> th ) ) $=
 ( a1i mpand ) ABCDBAEGFH $.
 $}
 ${
 mpan2i.1 $e |- ch $.
 mpan2i.2 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 mpan2i $p |- ( ph -> ( ps -> th ) ) $=
 ( a1i mpan2d ) ABCDCAEGFH $.
 $}
 ${
 mp2ani.1 $e |- ps $.
 mp2ani.2 $e |- ch $.
 mp2ani.3 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 mp2ani $p |- ( ph -> th ) $=
 ( mpani mpi ) ACDFABCDEGHI $.
 $}
 ${
 mp2and.1 $e |- ( ph -> ps ) $.
 mp2and.2 $e |- ( ph -> ch ) $.
 mp2and.3 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 mp2and $p |- ( ph -> th ) $=
 ( mpand mpd ) ACDFABCDEGHI $.
 $}
 ${
 mpanl1.1 $e |- ph $.
 mpanl1.2 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 mpanl1 $p |- ( ( ps /\ ch ) -> th ) $=
 ( wa jctl sylan ) BABGCDBAEHFI $.
 $}
 ${
 mpanl2.1 $e |- ps $.
 mpanl2.2 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 mpanl2 $p |- ( ( ph /\ ch ) -> th ) $=
 ( wa jctr sylan ) AABGCDABEHFI $.
 $}
 ${
 mpanl12.1 $e |- ph $.
 mpanl12.2 $e |- ps $.
 mpanl12.3 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 mpanl12 $p |- ( ch -> th ) $=
 ( mpanl1 mpan ) BCDFABCDEGHI $.
 $}
 ${
 mpanr1.1 $e |- ps $.
 mpanr1.2 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 mpanr1 $p |- ( ( ph /\ ch ) -> th ) $=
 ( anassrs mpanl2 ) ABCDEABCDFGH $.
 $}
 ${
 mpanr2.1 $e |- ch $.
 mpanr2.2 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 mpanr2 $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa jctr sylan2 ) BABCGDBCEHFI $.
 $}
 ${
 mpanr12.1 $e |- ps $.
 mpanr12.2 $e |- ch $.
 mpanr12.3 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 mpanr12 $p |- ( ph -> th ) $=
 ( mpanr1 mpan2 ) ACDFABCDEGHI $.
 $}
 ${
 mpanlr1.1 $e |- ps $.
 mpanlr1.2 $e |- ( ( ( ph /\ ( ps /\ ch ) ) /\ th ) -> ta ) $.
 mpanlr1 $p |- ( ( ( ph /\ ch ) /\ th ) -> ta ) $=
 ( wa jctl sylanl2 ) CABCHDECBFIGJ $.
 $}
 ${
 mpbirand.1 $e |- ( ph -> ch ) $.
 mpbirand.2 $e |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $.
 mpbirand $p |- ( ph -> ( ps <-> th ) ) $=
 ( wa biantrurd bitr4d ) ABCDGDFACDEHI $.
 $}
 ${
 mpbiran2d.1 $e |- ( ph -> th ) $.
 mpbiran2d.2 $e |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $.
 mpbiran2d $p |- ( ph -> ( ps <-> ch ) ) $=
 ( biancomd mpbirand ) ABDCEABDCFGH $.
 $}
 ${
 mpbiran.1 $e |- ps $.
 mpbiran.2 $e |- ( ph <-> ( ps /\ ch ) ) $.
 mpbiran $p |- ( ph <-> ch ) $=
 ( wa biantrur bitr4i ) ABCFCEBCDGH $.
 $}
 ${
 mpbiran2.1 $e |- ch $.
 mpbiran2.2 $e |- ( ph <-> ( ps /\ ch ) ) $.
 mpbiran2 $p |- ( ph <-> ps ) $=
 ( biancomi mpbiran ) ACBDACBEFG $.
 $}
 ${
 mpbir2an.1 $e |- ps $.
 mpbir2an.2 $e |- ch $.
 mpbir2an.maj $e |- ( ph <-> ( ps /\ ch ) ) $.
 mpbir2an $p |- ph $=
 ( mpbiran mpbir ) ACEABCDFGH $.
 $}
 ${
 mpbi2and.1 $e |- ( ph -> ps ) $.
 mpbi2and.2 $e |- ( ph -> ch ) $.
 mpbi2and.3 $e |- ( ph -> ( ( ps /\ ch ) <-> th ) ) $.
 mpbi2and $p |- ( ph -> th ) $=
 ( wa jca mpbid ) ABCHDABCEFIGJ $.
 $}
 ${
 mpbir2and.1 $e |- ( ph -> ch ) $.
 mpbir2and.2 $e |- ( ph -> th ) $.
 mpbir2and.3 $e |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $.
 mpbir2and $p |- ( ph -> ps ) $=
 ( wa jca mpbird ) ABCDHACDEFIGJ $.
 $}
 ${
 adant2.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 adantll $p |- ( ( ( th /\ ph ) /\ ps ) -> ch ) $=
 ( wa simpr sylan ) DAFABCDAGEH $.
 adantlr $p |- ( ( ( ph /\ th ) /\ ps ) -> ch ) $=
 ( wa simpl sylan ) ADFABCADGEH $.
 adantrl $p |- ( ( ph /\ ( th /\ ps ) ) -> ch ) $=
 ( wa simpr sylan2 ) DBFABCDBGEH $.
 adantrr $p |- ( ( ph /\ ( ps /\ th ) ) -> ch ) $=
 ( wa simpl sylan2 ) BDFABCBDGEH $.
 $}
 ${
 adantl2.1 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 adantlll $p |- ( ( ( ( ta /\ ph ) /\ ps ) /\ ch ) -> th ) $=
 ( wa simpr sylanl1 ) EAGABCDEAHFI $.
 adantllr $p |- ( ( ( ( ph /\ ta ) /\ ps ) /\ ch ) -> th ) $=
 ( wa simpl sylanl1 ) AEGABCDAEHFI $.
 adantlrl $p |- ( ( ( ph /\ ( ta /\ ps ) ) /\ ch ) -> th ) $=
 ( wa simpr sylanl2 ) EBGABCDEBHFI $.
 adantlrr $p |- ( ( ( ph /\ ( ps /\ ta ) ) /\ ch ) -> th ) $=
 ( wa simpl sylanl2 ) BEGABCDBEHFI $.
 $}
 ${
 adantr2.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 adantrll $p |- ( ( ph /\ ( ( ta /\ ps ) /\ ch ) ) -> th ) $=
 ( wa simpr sylanr1 ) EBGABCDEBHFI $.
 adantrlr $p |- ( ( ph /\ ( ( ps /\ ta ) /\ ch ) ) -> th ) $=
 ( wa simpl sylanr1 ) BEGABCDBEHFI $.
 adantrrl $p |- ( ( ph /\ ( ps /\ ( ta /\ ch ) ) ) -> th ) $=
 ( wa simpr sylanr2 ) ECGABCDECHFI $.
 adantrrr $p |- ( ( ph /\ ( ps /\ ( ch /\ ta ) ) ) -> th ) $=
 ( wa simpl sylanr2 ) CEGABCDCEHFI $.
 $}
 ${
 ad2ant.1 $e |- ( ph -> ps ) $.
 ad2antrr $p |- ( ( ( ph /\ ch ) /\ th ) -> ps ) $=
 ( adantr adantlr ) ADBCABDEFG $.
 ad2antlr $p |- ( ( ( ch /\ ph ) /\ th ) -> ps ) $=
 ( adantr adantll ) ADBCABDEFG $.
 ad2antrl $p |- ( ( ch /\ ( ph /\ th ) ) -> ps ) $=
 ( adantl adantrr ) CABDABCEFG $.
 ad2antll $p |- ( ( ch /\ ( th /\ ph ) ) -> ps ) $=
 ( wa adantl ) DAFBCABDEGG $.
 ad3antrrr $p |- ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) -> ps ) $=
 ( wa adantr ad2antrr ) ACGBDEABCFHI $.
 ad3antlr $p |- ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) -> ps ) $=
 ( wa adantl ad2antrr ) CAGBDEABCFHI $.
 ad4antr $p |- ( ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) /\ et ) -> ps ) $=
 ( wa adantr ad3antrrr ) ACHBDEFABCGIJ $.
 ad4antlr $p |- ( ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) /\ et ) -> ps ) $=
 ( wa adantl ad3antrrr ) CAHBDEFABCGIJ $.
 ad5antr $p |- ( ( ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) /\ et )
 /\ ze ) -> ps ) $=
 ( wa adantr ad4antr ) ACIBDEFGABCHJK $.
 ad5antlr $p |- ( ( ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) /\ et )
 /\ ze ) -> ps ) $=
 ( wa adantl ad4antr ) CAIBDEFGABCHJK $.
 ad6antr $p |- ( ( ( ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) -> ps ) $=
 ( wa adantr ad5antr ) ACJBDEFGHABCIKL $.
 ad6antlr $p |- ( ( ( ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) -> ps ) $=
 ( wa adantl ad5antr ) CAJBDEFGHABCIKL $.
 ad7antr $p |- ( ( ( ( ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) -> ps ) $=
 ( wa adantr ad6antr ) ACKBDEFGHIABCJLM $.
 ad7antlr $p |- ( ( ( ( ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) -> ps ) $=
 ( wa adantl ad6antr ) CAKBDEFGHIABCJLM $.
 ad8antr $p |- ( ( ( ( ( ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) /\ mu ) -> ps ) $=
 ( wa adantr ad7antr ) ACLBDEFGHIJABCKMN $.
 ad8antlr $p |- ( ( ( ( ( ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) /\ mu ) -> ps ) $=
 ( wa adantl ad7antr ) CALBDEFGHIJABCKMN $.
 ad9antr $p |- ( ( ( ( ( ( ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) -> ps ) $=
 ( wa adantr ad8antr ) ACMBDEFGHIJKABCLNO $.
 ad9antlr $p |- ( ( ( ( ( ( ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) -> ps ) $=
 ( wa adantl ad8antr ) CAMBDEFGHIJKABCLNO $.
 ad10antr $p |- ( ( ( ( ( ( ( ( ( ( ( ph /\ ch ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) /\ ka ) -> ps ) $=
 ( wa adantr ad9antr ) ACNBDEFGHIJKLABCMOP $.
 ad10antlr $p |- ( ( ( ( ( ( ( ( ( ( ( ch /\ ph ) /\ th ) /\ ta ) /\ et )
 /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) /\ ka ) -> ps ) $=
 ( wa adantl ad9antr ) CANBDEFGHIJKLABCMOP $.
 $}
 ${
 ad2ant2.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 ad2ant2l $p |- ( ( ( th /\ ph ) /\ ( ta /\ ps ) ) -> ch ) $=
 ( wa adantrl adantll ) AEBGCDABCEFHI $.
 ad2ant2r $p |- ( ( ( ph /\ th ) /\ ( ps /\ ta ) ) -> ch ) $=
 ( wa adantrr adantlr ) ABEGCDABCEFHI $.
 ad2ant2lr $p |- ( ( ( th /\ ph ) /\ ( ps /\ ta ) ) -> ch ) $=
 ( wa adantrr adantll ) ABEGCDABCEFHI $.
 ad2ant2rl $p |- ( ( ( ph /\ th ) /\ ( ta /\ ps ) ) -> ch ) $=
 ( wa adantrl adantlr ) AEBGCDABCEFHI $.
 $}
 ${
 adantl3r.1 $e |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $.
 adantl3r $p |- ( ( ( ( ( ph /\ et ) /\ ps ) /\ ch ) /\ th ) -> ta ) $=
 ( wa id adantlr sylanl1 ) AFHBHABHZCDEABLFLIJGK $.
 $}
 ${
 ad4ant2.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 ad4ant13 $p |- ( ( ( ( ph /\ th ) /\ ps ) /\ ta ) -> ch ) $=
 ( wa adantr adantllr ) ABECDABGCEFHI $.
 ad4ant14 $p |- ( ( ( ( ph /\ th ) /\ ta ) /\ ps ) -> ch ) $=
 ( wa adantlr ) ADGBCEABCDFHH $.
 ad4ant23 $p |- ( ( ( ( th /\ ph ) /\ ps ) /\ ta ) -> ch ) $=
 ( wa adantr adantlll ) ABECDABGCEFHI $.
 ad4ant24 $p |- ( ( ( ( th /\ ph ) /\ ta ) /\ ps ) -> ch ) $=
 ( adantlr adantlll ) AEBCDABCEFGH $.
 $}
 ${
 adantl4r.1 $e |- ( ( ( ( ( ph /\ si ) /\ rh ) /\ mu ) /\ la ) -> ka ) $.
 adantl4r $p |- ( ( ( ( ( ( ph /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la )
 -> ka ) $=
 ( wa wi ex adantl3r imp ) ABICIDIEIFGACDEFGJBACIDIEIFGHKLM $.
 $}
 ${
 ad5ant2.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 ad5ant13 $p |- ( ( ( ( ( ph /\ th ) /\ ps ) /\ ta ) /\ et ) -> ch ) $=
 ( wa adantlr ad2antrr ) ADHBHCEFABCDGIJ $.
 ad5ant14 $p |- ( ( ( ( ( ph /\ th ) /\ ta ) /\ ps ) /\ et ) -> ch ) $=
 ( wa adantlr ad4ant13 ) ADHBCEFABCDGIJ $.
 ad5ant15 $p |- ( ( ( ( ( ph /\ th ) /\ ta ) /\ et ) /\ ps ) -> ch ) $=
 ( wa adantlr ad4ant14 ) ADHBCEFABCDGIJ $.
 ad5ant23 $p |- ( ( ( ( ( th /\ ph ) /\ ps ) /\ ta ) /\ et ) -> ch ) $=
 ( wa adantll ad2antrr ) DAHBHCEFABCDGIJ $.
 ad5ant24 $p |- ( ( ( ( ( th /\ ph ) /\ ta ) /\ ps ) /\ et ) -> ch ) $=
 ( wa adantll ad4ant13 ) DAHBCEFABCDGIJ $.
 ad5ant25 $p |- ( ( ( ( ( th /\ ph ) /\ ta ) /\ et ) /\ ps ) -> ch ) $=
 ( wa adantll ad4ant14 ) DAHBCEFABCDGIJ $.
 $}
 ${
 adantl5r.1 $e |- ( ( ( ( ( ( ph /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la )
 -> ka ) $.
 adantl5r $p |- ( ( ( ( ( ( ( ph /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu )
 /\ la ) -> ka ) $=
 ( wa wi ex adantl4r imp ) ABJCJDJEJFJGHABCDEFGHKACJDJEJFJGHILMN $.
 $}
 ${
 adantl6r.1 $e |- ( ( ( ( ( ( ( ph /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu )
 /\ la ) -> ka ) $.
 adantl6r $p |- ( ( ( ( ( ( ( ( ph /\ ta ) /\ et ) /\ ze ) /\ si ) /\ rh )
 /\ mu ) /\ la ) -> ka ) $=
 ( wa wi ex adantl5r imp ) ABKCKDKEKFKGKHIABCDEFGHILACKDKEKFKGKHIJMNO $.
 $}
 pm3.33 $p |- ( ( ( ph -> ps ) /\ ( ps -> ch ) ) -> ( ph -> ch ) ) $=
 ( wi imim1 imp ) ABDBCDACDABCEF $.
 pm3.34 $p |- ( ( ( ps -> ch ) /\ ( ph -> ps ) ) -> ( ph -> ch ) ) $=
 ( wi imim2 imp ) BCDABDACDBCAEF $.
 simpll $p |- ( ( ( ph /\ ps ) /\ ch ) -> ph ) $=
 ( id ad2antrr ) AABCADE $.
 ${
 simplld.1 $e |- ( ph -> ( ( ps /\ ch ) /\ th ) ) $.
 simplld $p |- ( ph -> ps ) $=
 ( wa simpld ) ABCABCFDEGG $.
 $}
 simplr $p |- ( ( ( ph /\ ps ) /\ ch ) -> ps ) $=
 ( id ad2antlr ) BBACBDE $.
 ${
 simplrd.1 $e |- ( ph -> ( ( ps /\ ch ) /\ th ) ) $.
 simplrd $p |- ( ph -> ch ) $=
 ( wa simpld simprd ) ABCABCFDEGH $.
 $}
 simprl $p |- ( ( ph /\ ( ps /\ ch ) ) -> ps ) $=
 ( id ad2antrl ) BBACBDE $.
 ${
 simprld.1 $e |- ( ph -> ( ps /\ ( ch /\ th ) ) ) $.
 simprld $p |- ( ph -> ch ) $=
 ( wa simprd simpld ) ACDABCDFEGH $.
 $}
 simprr $p |- ( ( ph /\ ( ps /\ ch ) ) -> ch ) $=
 ( id ad2antll ) CCABCDE $.
 ${
 simprrd.1 $e |- ( ph -> ( ps /\ ( ch /\ th ) ) ) $.
 simprrd $p |- ( ph -> th ) $=
 ( wa simprd ) ACDABCDFEGG $.
 $}
 simplll $p |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ph ) $=
 ( id ad3antrrr ) AABCDAEF $.
 simpllr $p |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ps ) $=
 ( id ad3antlr ) BBACDBEF $.
 simplrl $p |- ( ( ( ph /\ ( ps /\ ch ) ) /\ th ) -> ps ) $=
 ( wa simpl ad2antlr ) BCEBADBCFG $.
 simplrr $p |- ( ( ( ph /\ ( ps /\ ch ) ) /\ th ) -> ch ) $=
 ( wa simpr ad2antlr ) BCECADBCFG $.
 simprll $p |- ( ( ph /\ ( ( ps /\ ch ) /\ th ) ) -> ps ) $=
 ( wa simpl ad2antrl ) BCEBADBCFG $.
 simprlr $p |- ( ( ph /\ ( ( ps /\ ch ) /\ th ) ) -> ch ) $=
 ( wa simpr ad2antrl ) BCECADBCFG $.
 simprrl $p |- ( ( ph /\ ( ps /\ ( ch /\ th ) ) ) -> ch ) $=
 ( wa simpl ad2antll ) CDECABCDFG $.
 simprrr $p |- ( ( ph /\ ( ps /\ ( ch /\ th ) ) ) -> th ) $=
 ( wa simpr ad2antll ) CDEDABCDFG $.
 simp-4l $p |- ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta ) -> ph ) $=
 ( id ad4antr ) AABCDEAFG $.
 simp-4r $p |- ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta ) -> ps ) $=
 ( id ad4antlr ) BBACDEBFG $.
 simp-5l $p |- ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) -> ph ) $=
 ( id ad5antr ) AABCDEFAGH $.
 simp-5r $p |- ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) -> ps ) $=
 ( id ad5antlr ) BBACDEFBGH $.
 simp-6l $p |- ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) -> ph ) $=
 ( id ad6antr ) AABCDEFGAHI $.
 simp-6r $p |- ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) -> ps ) $=
 ( id ad6antlr ) BBACDEFGBHI $.
 simp-7l $p |- ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) -> ph ) $=
 ( id ad7antr ) AABCDEFGHAIJ $.
 simp-7r $p |- ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) -> ps ) $=
 ( id ad7antlr ) BBACDEFGHBIJ $.
 simp-8l $p |- ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) -> ph ) $=
 ( id ad8antr ) AABCDEFGHIAJK $.
 simp-8r $p |- ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) -> ps ) $=
 ( id ad8antlr ) BBACDEFGHIBJK $.
 simp-9l $p |- ( ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu ) -> ph ) $=
 ( id ad9antr ) AABCDEFGHIJAKL $.
 simp-9r $p |- ( ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu ) -> ps ) $=
 ( id ad9antlr ) BBACDEFGHIJBKL $.
 simp-10l $p |- ( ( ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) -> ph ) $=
 ( id ad10antr ) AABCDEFGHIJKALM $.
 simp-10r $p |- ( ( ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) -> ps ) $=
 ( id ad10antlr ) BBACDEFGHIJKBLM $.
 simp-11l $p |- ( ( ( ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) /\ ka ) -> ph ) $=
 ( wa simpl ad10antr ) ABMACDEFGHIJKLABNO $.
 simp-11r $p |- ( ( ( ( ( ( ( ( ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) /\ ta )
 /\ et ) /\ ze ) /\ si ) /\ rh ) /\ mu ) /\ la ) /\ ka ) -> ps ) $=
 ( wa simpr ad10antr ) ABMBCDEFGHIJKLABNO $.
 ${
 pm2.01da.1 $e |- ( ( ph /\ ps ) -> -. ps ) $.
 pm2.01da $p |- ( ph -> -. ps ) $=
 ( wn ex pm2.01d ) ABABBDCEF $.
 $}
 ${
 pm2.18da.1 $e |- ( ( ph /\ -. ps ) -> ps ) $.
 pm2.18da $p |- ( ph -> ps ) $=
 ( wn ex pm2.18d ) ABABDBCEF $.
 $}
 ${
 impbida.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 impbida.2 $e |- ( ( ph /\ ch ) -> ps ) $.
 impbida $p |- ( ph -> ( ps <-> ch ) ) $=
 ( ex impbid ) ABCABCDFACBEFG $.
 $}
 ${
 pm5.21nd.1 $e |- ( ( ph /\ ps ) -> th ) $.
 pm5.21nd.2 $e |- ( ( ph /\ ch ) -> th ) $.
 pm5.21nd.3 $e |- ( th -> ( ps <-> ch ) ) $.
 pm5.21nd $p |- ( ph -> ( ps <-> ch ) ) $=
 ( ex wb wi a1i pm5.21ndd ) ADBCABDEHACDFHDBCIJAGKL $.
 $}
 pm3.35 $p |- ( ( ph /\ ( ph -> ps ) ) -> ps ) $=
 ( wi pm2.27 imp ) AABCBABDE $.
 ${
 pm5.74da.1 $e |- ( ( ph /\ ps ) -> ( ch <-> th ) ) $.
 pm5.74da $p |- ( ph -> ( ( ps -> ch ) <-> ( ps -> th ) ) ) $=
 ( wb ex pm5.74d ) ABCDABCDFEGH $.
 $}
 bitr $p |- ( ( ( ph <-> ps ) /\ ( ps <-> ch ) ) -> ( ph <-> ch ) ) $=
 ( wb bibi1 biimpar ) ABDACDBCDABCEF $.
 biantr $p |- ( ( ( ph <-> ps ) /\ ( ch <-> ps ) ) -> ( ph <-> ch ) ) $=
 ( wb id bibi2d biimparc ) CBDZACDABDHCBAHEFG $.
 pm4.14 $p |- ( ( ( ph /\ ps ) -> ch ) <-> ( ( ph /\ -. ch ) -> -. ps ) ) $=
 ( wi wn wa con34b imbi2i impexp 3bitr4i ) ABCDZDACEZBEZDZDABFCDALFMDKNABCGH
 ABCIALMIJ $.
 pm3.37 $p |- ( ( ( ph /\ ps ) -> ch ) -> ( ( ph /\ -. ch ) -> -. ps ) ) $=
 ( wa wi wn pm4.14 biimpi ) ABDCEACFDBFEABCGH $.
 anim12 $p |- ( ( ( ph -> ps ) /\ ( ch -> th ) )
 -> ( ( ph /\ ch ) -> ( ps /\ th ) ) ) $=
 ( wi id im2anan9 ) ABEZABCDEZCDHFIFG $.
 pm3.4 $p |- ( ( ph /\ ps ) -> ( ph -> ps ) ) $=
 ( wa simpr a1d ) ABCBAABDE $.
 ${
 exbiri.1 $e |- ( ( ph /\ ps ) -> ( ch <-> th ) ) $.
 exbiri $p |- ( ph -> ( ps -> ( th -> ch ) ) ) $=
 ( wa biimpar exp31 ) ABDCABFCDEGH $.
 $}
 ${
 pm2.61ian.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 pm2.61ian.2 $e |- ( ( -. ph /\ ps ) -> ch ) $.
 pm2.61ian $p |- ( ps -> ch ) $=
 ( wi ex wn pm2.61i ) ABCFABCDGAHBCEGI $.
 $}
 ${
 pm2.61dan.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 pm2.61dan.2 $e |- ( ( ph /\ -. ps ) -> ch ) $.
 pm2.61dan $p |- ( ph -> ch ) $=
 ( ex wn pm2.61d ) ABCABCDFABGCEFH $.
 $}
 ${
 pm2.61ddan.1 $e |- ( ( ph /\ ps ) -> th ) $.
 pm2.61ddan.2 $e |- ( ( ph /\ ch ) -> th ) $.
 pm2.61ddan.3 $e |- ( ( ph /\ ( -. ps /\ -. ch ) ) -> th ) $.
 pm2.61ddan $p |- ( ph -> th ) $=
 ( wn wa adantlr anassrs pm2.61dan ) ABDEABHZICDACDMFJAMCHDGKLL $.
 $}
 ${
 pm2.61dda.1 $e |- ( ( ph /\ -. ps ) -> th ) $.
 pm2.61dda.2 $e |- ( ( ph /\ -. ch ) -> th ) $.
 pm2.61dda.3 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 pm2.61dda $p |- ( ph -> th ) $=
 ( wa anassrs wn adantlr pm2.61dan ) ABDABHCDABCDGIACJDBFKLEL $.
 $}
 ${
 mtand.1 $e |- ( ph -> -. ch ) $.
 mtand.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 mtand $p |- ( ph -> -. ps ) $=
 ( ex mtod ) ABCDABCEFG $.
 $}
 ${
 pm2.65da.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 pm2.65da.2 $e |- ( ( ph /\ ps ) -> -. ch ) $.
 pm2.65da $p |- ( ph -> -. ps ) $=
 ( ex wn pm2.65d ) ABCABCDFABCGEFH $.
 $}
 ${
 condan.1 $e |- ( ( ph /\ -. ps ) -> ch ) $.
 condan.2 $e |- ( ( ph /\ -. ps ) -> -. ch ) $.
 condan $p |- ( ph -> ps ) $=
 ( wn pm2.65da notnotrd ) ABABFCDEGH $.
 $}
 biadan $p |- ( ( ph -> ps ) <->
 ( ( ps -> ( ph <-> ch ) ) <-> ( ph <-> ( ps /\ ch ) ) ) ) $=
 ( wi wa wb pm4.71r bicom pm5.32 bibi12i biluk 3bitr4ri 3bitri ) ABDABAEZFNA
 FZBACFDZABCEZFZFZABGANHRPFQAFZNQFZFSORTPUAAQHBACIJPRHNAQKLM $.
 ${
 biadani.1 $e |- ( ph -> ps ) $.
 biadani $p |- ( ( ps -> ( ph <-> ch ) ) <-> ( ph <-> ( ps /\ ch ) ) ) $=
 ( wi wb wa biadan mpbi ) ABEBACFEABCGFFDABCHI $.
 $( (New usage is discouraged.) $) 
 biadaniALT $p |- ( ( ps -> ( ph <-> ch ) ) <-> ( ph <-> ( ps /\ ch ) ) ) $=
 ( wb wi wa pm5.32 pm4.71ri bibi1i bitr4i ) BACEFBAGZBCGZEAMEBACHALMABDIJK
 $.
 biadanii.2 $e |- ( ps -> ( ph <-> ch ) ) $.
 biadanii $p |- ( ph <-> ( ps /\ ch ) ) $=
 ( wb wi wa biadani mpbi ) BACFGABCHFEABCDIJ $.
 $}
 ${
 biadanid.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 biadanid.2 $e |- ( ( ph /\ ch ) -> ( ps <-> th ) ) $.
 biadanid $p |- ( ph -> ( ps <-> ( ch /\ th ) ) ) $=
 ( wa biimpa an32s mpdan jca biimpar anasss impbida ) ABCDGABGZCDEOCDEACBD
 ACGZBDFHIJKACDBPBDFLMN $.
 $}
 pm5.1 $p |- ( ( ph /\ ps ) -> ( ph <-> ps ) ) $=
 ( wb pm5.501 biimpa ) ABABCABDE $.
 pm5.21 $p |- ( ( -. ph /\ -. ps ) -> ( ph <-> ps ) ) $=
 ( wn wb pm5.21im imp ) ACBCABDABEF $.
 pm5.35 $p |- ( ( ( ph -> ps ) /\ ( ph -> ch ) ) ->
 ( ph -> ( ps <-> ch ) ) ) $=
 ( wi wa pm5.1 pm5.74rd ) ABDZACDZEABCHIFG $.
 abai $p |- ( ( ph /\ ps ) <-> ( ph /\ ( ph -> ps ) ) ) $=
 ( wi biimt pm5.32i ) ABABCABDE $.
 abab $p |- ( ( ph /\ ps ) <-> ( ph /\ ( ph <-> ps ) ) ) $=
 ( wa wb simpl pm5.1 jca wi biimp anim2i abai sylibr impbii ) ABCZAABDZCZNAO
 ABEABFGPAABHZCNOQAABIJABKLM $.
 pm4.45im $p |- ( ph <-> ( ph /\ ( ps -> ph ) ) ) $=
 ( wi ax-1 pm4.71i ) ABACABDE $.
 impimprbi $p |- ( ( ph <-> ps ) <-> ( ( ph -> ps ) <-> ( ps -> ph ) ) ) $=
 ( wb wi wa dfbi2 pm5.1 sylbi impbi wn pm2.521 pm2.24d bija impbii ) ABCZABD
 ZBADZCZOPQERABFPQGHPQOABIPJQOABKLMN $.
 nan $p |- ( ( ph -> -. ( ps /\ ch ) ) <-> ( ( ph /\ ps ) -> -. ch ) ) $=
 ( wa wn wi impexp imnan imbi2i bitr2i ) ABDCEZFABKFZFABCDEZFABKGLMABCHIJ $.
 pm5.31 $p |- ( ( ch /\ ( ph -> ps ) ) -> ( ph -> ( ps /\ ch ) ) ) $=
 ( wi wa simpr simpl jctird ) CABDZEABCCIFCIGH $.
 pm5.31r $p |- ( ( ch /\ ( ph -> ps ) ) -> ( ph -> ( ch /\ ps ) ) ) $=
 ( wi ax-1 id anim12ii ) CACABDZBCAEHFG $.
 pm4.15 $p |- ( ( ( ph /\ ps ) -> -. ch ) <-> ( ( ps /\ ch ) -> -. ph ) ) $=
 ( wa wn wi con2b nan bitr2i ) BCDZAEFAJEFABDCEFJAGABCHI $.
 pm5.36 $p |- ( ( ph /\ ( ph <-> ps ) ) <-> ( ps /\ ( ph <-> ps ) ) ) $=
 ( wb id pm5.32ri ) ABCZABFDE $.
 annotanannot $p |- ( ( ph /\ -. ( ph /\ ps ) ) <-> ( ph /\ -. ps ) ) $=
 ( wa wn ibar bicomd notbid pm5.32i ) AABCZDBDAIBABIABEFGH $.
 pm5.33 $p |- ( ( ph /\ ( ps -> ch ) ) <->
 ( ph /\ ( ( ph /\ ps ) -> ch ) ) ) $=
 ( wi wa ibar imbi1d pm5.32i ) ABCDABEZCDABICABFGH $.
 ${
 syl12anc.1 $e |- ( ph -> ps ) $.
 syl12anc.2 $e |- ( ph -> ch ) $.
 syl12anc.3 $e |- ( ph -> th ) $.
 ${
 syl12anc.4 $e |- ( ( ps /\ ( ch /\ th ) ) -> ta ) $.
 syl12anc $p |- ( ph -> ta ) $=
 ( wa jca syl2anc ) ABCDJEFACDGHKIL $.
 $}
 ${
 syl21anc.4 $e |- ( ( ( ps /\ ch ) /\ th ) -> ta ) $.
 syl21anc $p |- ( ph -> ta ) $=
 ( wa jca syl2anc ) ABCJDEABCFGKHIL $.
 $}
 ${
 syl22anc.4 $e |- ( ph -> ta ) $.
 syl22anc.5 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta ) ) -> et ) $.
 syl22anc $p |- ( ph -> et ) $=
 ( wa jca syl12anc ) ABCLDEFABCGHMIJKN $.
 $}
 $}
 ${
 bibiad.1 $e |- ( ( ph /\ ps ) -> th ) $.
 bibiad.2 $e |- ( ( ph /\ ch ) -> th ) $.
 bibiad.3 $e |- ( ( ph /\ th ) -> ( ps <-> ch ) ) $.
 bibiad $p |- ( ph -> ( ps <-> ch ) ) $=
 ( wa simpl simpr biimpa syl21anc biimpar impbida ) ABCABHADBCABIEABJADHZB
 CGKLACHADCBACIFACJOBCGMLN $.
 $}
 ${
 syl1111anc.1 $e |- ( ph -> ps ) $.
 syl1111anc.2 $e |- ( ph -> ch ) $.
 syl1111anc.3 $e |- ( ph -> th ) $.
 syl1111anc.4 $e |- ( ph -> ta ) $.
 syl1111anc.5 $e |- ( ( ( ( ps /\ ch ) /\ th ) /\ ta ) -> et ) $.
 syl1111anc $p |- ( ph -> et ) $=
 ( wa jca syl21anc ) ABCLDEFABCGHMIJKN $.
 $}
 ${
 syldbl2.1 $e |- ( ( ph /\ ps ) -> ( ps -> th ) ) $.
 syldbl2 $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa com12 anabsi7 ) ABCABEBCDFG $.
 $}
 ${
 mpsyl4anc.1 $e |- ph $.
 mpsyl4anc.2 $e |- ps $.
 mpsyl4anc.3 $e |- ch $.
 mpsyl4anc.4 $e |- ( th -> ta ) $.
 mpsyl4anc.5 $e |- ( ( ( ( ph /\ ps ) /\ ch ) /\ ta ) -> et ) $.
 mpsyl4anc $p |- ( th -> et ) $=
 ( a1i syl1111anc ) DABCEFADGLBDHLCDILJKM $.
 $}
 pm4.87 $p |- ( ( ( ( ( ph /\ ps ) -> ch ) <-> ( ph -> ( ps -> ch ) ) ) /\
 ( ( ph -> ( ps -> ch ) ) <-> ( ps -> ( ph -> ch ) ) ) ) /\
 ( ( ps -> ( ph -> ch ) ) <-> ( ( ps /\ ph ) -> ch ) ) ) $=
 ( wa wi wb impexp bi2.04 pm3.2i bicomi ) ABDCEABCEEZFZKBACEEZFZDMBADCEZFLNA
 BCGABCHIOMBACGJI $.
 bimsc1 $p |- ( ( ( ph -> ps ) /\ ( ch <-> ( ps /\ ph ) ) )
 -> ( ch <-> ph ) ) $=
 ( wa wb wi id simpr ancr impbid2 sylan9bbr ) CBADZEZCLABFZAMGNLABAHABIJK $.
 ${
 a2and.1 $e |- ( ph -> ( ( ps /\ rh ) -> ( ta -> th ) ) ) $.
 a2and.2 $e |- ( ph -> ( ( ps /\ rh ) -> ch ) ) $.
 a2and $p |- ( ph -> ( ( ( ps /\ ch ) -> ta )
 -> ( ( ps /\ rh ) -> th ) ) ) $=
 ( wa wi expd imdistand imim1 com3l syl6c com23 ) ABFIZBCIZEJZDAQEDJZRSDJG
 ABFCABFCHKLSTRDREDMNOP $.
 $}
 ${
 animpimp2impd.1 $e |- ( ( ps /\ ph ) -> ( ch -> ( th -> et ) ) ) $.
 animpimp2impd.2 $e |- ( ( ps /\ ( ph /\ th ) ) -> ( et -> ta ) ) $.
 animpimp2impd $p |- ( ph -> ( ( ps -> ch ) -> ( ps -> ( th -> ta ) ) ) ) $=
 ( wi wa expr a2d syld expcom ) ABCDEIZBACOIBAJZCDFIOGPDFEBADFEIHKLMNL $.
 $}
 $c \/ $. 
 wo $a wff ( ph \/ ps ) $.
 df-or $a |- ( ( ph \/ ps ) <-> ( -. ph -> ps ) ) $.
 pm4.64 $p |- ( ( -. ph -> ps ) <-> ( ph \/ ps ) ) $=
 ( wo wn wi df-or bicomi ) ABCADBEABFG $.
 pm4.66 $p |- ( ( -. ph -> -. ps ) <-> ( ph \/ -. ps ) ) $=
 ( wn pm4.64 ) ABCD $.
 pm2.53 $p |- ( ( ph \/ ps ) -> ( -. ph -> ps ) ) $=
 ( wo wn wi df-or biimpi ) ABCADBEABFG $.
 pm2.54 $p |- ( ( -. ph -> ps ) -> ( ph \/ ps ) ) $=
 ( wo wn wi df-or biimpri ) ABCADBEABFG $.
 imor $p |- ( ( ph -> ps ) <-> ( -. ph \/ ps ) ) $=
 ( wi wn wo notnotb imbi1i df-or bitr4i ) ABCADZDZBCJBEAKBAFGJBHI $.
 ${
 imori.1 $e |- ( ph -> ps ) $.
 imori $p |- ( -. ph \/ ps ) $=
 ( wi wn wo imor mpbi ) ABDAEBFCABGH $.
 $}
 ${
 imorri.1 $e |- ( -. ph \/ ps ) $.
 imorri $p |- ( ph -> ps ) $=
 ( wi wn wo imor mpbir ) ABDAEBFCABGH $.
 $}
 pm4.62 $p |- ( ( ph -> -. ps ) <-> ( -. ph \/ -. ps ) ) $=
 ( wn imor ) ABCD $.
 ${
 jaoi.1 $e |- ( ph -> ps ) $.
 jaoi.2 $e |- ( ch -> ps ) $.
 jaoi $p |- ( ( ph \/ ch ) -> ps ) $=
 ( wo wn pm2.53 syl6 pm2.61d2 ) ACFZABKAGCBACHEIDJ $.
 $}
 ${
 jao1i.1 $e |- ( ps -> ( ch -> ph ) ) $.
 jao1i $p |- ( ( ph \/ ps ) -> ( ch -> ph ) ) $=
 ( wi ax-1 jaoi ) ACAEBACFDG $.
 $}
 ${
 jaod.1 $e |- ( ph -> ( ps -> ch ) ) $.
 jaod.2 $e |- ( ph -> ( th -> ch ) ) $.
 jaod $p |- ( ph -> ( ( ps \/ th ) -> ch ) ) $=
 ( wo wi com12 jaoi ) BDGACBACHDABCEIADCFIJI $.
 jaod.3 $e |- ( ph -> ( ps \/ th ) ) $.
 mpjaod $p |- ( ph -> ch ) $=
 ( wo jaod mpd ) ABDHCGABCDEFIJ $.
 $}
 ${
 ori.1 $e |- ( ph \/ ps ) $.
 ori $p |- ( -. ph -> ps ) $=
 ( wo wn wi df-or mpbi ) ABDAEBFCABGH $.
 $}
 ${
 orri.1 $e |- ( -. ph -> ps ) $.
 orri $p |- ( ph \/ ps ) $=
 ( wo wn wi df-or mpbir ) ABDAEBFCABGH $.
 $}
 ${
 orrd.1 $e |- ( ph -> ( -. ps -> ch ) ) $.
 orrd $p |- ( ph -> ( ps \/ ch ) ) $=
 ( wn wi wo pm2.54 syl ) ABECFBCGDBCHI $.
 $}
 ${
 ord.1 $e |- ( ph -> ( ps \/ ch ) ) $.
 ord $p |- ( ph -> ( -. ps -> ch ) ) $=
 ( wo wn wi df-or sylib ) ABCEBFCGDBCHI $.
 $}
 ${
 orci.1 $e |- ph $.
 orci $p |- ( ph \/ ps ) $=
 ( pm2.24i orri ) ABABCDE $.
 olci $p |- ( ps \/ ph ) $=
 ( wn a1i orri ) BAABDCEF $.
 $}
 orc $p |- ( ph -> ( ph \/ ps ) ) $=
 ( pm2.24 orrd ) AABABCD $.
 olc $p |- ( ph -> ( ps \/ ph ) ) $=
 ( wn ax-1 orrd ) ABAABCDE $.
 pm1.4 $p |- ( ( ph \/ ps ) -> ( ps \/ ph ) ) $=
 ( wo olc orc jaoi ) ABACBABDBAEF $.
 orcom $p |- ( ( ph \/ ps ) <-> ( ps \/ ph ) ) $=
 ( wo pm1.4 impbii ) ABCBACABDBADE $.
 ${
 orcomd.1 $e |- ( ph -> ( ps \/ ch ) ) $.
 orcomd $p |- ( ph -> ( ch \/ ps ) ) $=
 ( wo orcom sylib ) ABCECBEDBCFG $.
 $}
 ${
 orcoms.1 $e |- ( ( ph \/ ps ) -> ch ) $.
 orcoms $p |- ( ( ps \/ ph ) -> ch ) $=
 ( wo pm1.4 syl ) BAEABECBAFDG $.
 $}
 ${
 orcd.1 $e |- ( ph -> ps ) $.
 orcd $p |- ( ph -> ( ps \/ ch ) ) $=
 ( wo orc syl ) ABBCEDBCFG $.
 olcd $p |- ( ph -> ( ch \/ ps ) ) $=
 ( orcd orcomd ) ABCABCDEF $.
 $}
 ${
 orcs.1 $e |- ( ( ph \/ ps ) -> ch ) $.
 orcs $p |- ( ph -> ch ) $=
 ( wo orc syl ) AABECABFDG $.
 $}
 ${
 olcs.1 $e |- ( ( ph \/ ps ) -> ch ) $.
 olcs $p |- ( ps -> ch ) $=
 ( orcoms orcs ) BACABCDEF $.
 $}
 ${
 olcnd.1 $e |- ( ph -> ( ps \/ ch ) ) $.
 olcnd.2 $e |- ( ph -> -. ch ) $.
 olcnd $p |- ( ph -> ps ) $=
 ( ord mt3d ) ABCEABCDFG $.
 $}
 ${
 orcnd.1 $e |- ( ph -> ( ps \/ ch ) ) $.
 orcnd.2 $e |- ( ph -> -. ps ) $.
 orcnd $p |- ( ph -> ch ) $=
 ( orcomd olcnd ) ACBABCDFEG $.
 $}
 ${
 mtord.1 $e |- ( ph -> -. ch ) $.
 mtord.2 $e |- ( ph -> -. th ) $.
 mtord.3 $e |- ( ph -> ( ps -> ( ch \/ th ) ) ) $.
 mtord $p |- ( ph -> -. ps ) $=
 ( wo wn pm2.53 syl6ci mtod ) ABDFABCDHCIDGECDJKL $.
 $}
 ${
 pm3.2ni.1 $e |- -. ph $.
 pm3.2ni.2 $e |- -. ps $.
 pm3.2ni $p |- -. ( ph \/ ps ) $=
 ( wo id pm2.21i jaoi mto ) ABEACAABAFBADGHI $.
 $}
 pm2.45 $p |- ( -. ( ph \/ ps ) -> -. ph ) $=
 ( wo orc con3i ) AABCABDE $.
 pm2.46 $p |- ( -. ( ph \/ ps ) -> -. ps ) $=
 ( wo olc con3i ) BABCBADE $.
 pm2.47 $p |- ( -. ( ph \/ ps ) -> ( -. ph \/ ps ) ) $=
 ( wo wn pm2.45 orcd ) ABCDADBABEF $.
 pm2.48 $p |- ( -. ( ph \/ ps ) -> ( ph \/ -. ps ) ) $=
 ( wo wn pm2.46 olcd ) ABCDBDAABEF $.
 pm2.49 $p |- ( -. ( ph \/ ps ) -> ( -. ph \/ -. ps ) ) $=
 ( wo wn pm2.46 olcd ) ABCDBDADABEF $.
 norbi $p |- ( -. ( ph \/ ps ) -> ( ph <-> ps ) ) $=
 ( wo orc olc pm5.21ni ) AABCBABDBAEF $.
 nbior $p |- ( -. ( ph <-> ps ) -> ( ph \/ ps ) ) $=
 ( wo wb norbi con1i ) ABCABDABEF $.
 orel1 $p |- ( -. ph -> ( ( ph \/ ps ) -> ps ) ) $=
 ( wo wn pm2.53 com12 ) ABCADBABEF $.
 pm2.25 $p |- ( ph \/ ( ( ph \/ ps ) -> ps ) ) $=
 ( wo wi orel1 orri ) AABCBDABEF $.
 orel2 $p |- ( -. ph -> ( ( ps \/ ph ) -> ps ) ) $=
 ( wn idd pm2.21 jaod ) ACZBBAGBDABEF $.
 pm2.67-2 $p |- ( ( ( ph \/ ch ) -> ps ) -> ( ph -> ps ) ) $=
 ( wo orc imim1i ) AACDBACEF $.
 pm2.67 $p |- ( ( ( ph \/ ps ) -> ps ) -> ( ph -> ps ) ) $=
 ( pm2.67-2 ) ABBC $.
 curryax $p |- ( ph \/ ( ph -> ps ) ) $=
 ( wi pm2.21 orri ) AABCABDE $.
 exmid $p |- ( ph \/ -. ph ) $=
 ( wn id orri ) AABZECD $.
 exmidd $p |- ( ph -> ( ps \/ -. ps ) ) $=
 ( wn wo exmid a1i ) BBCDABEF $.
 pm2.1 $p |- ( -. ph \/ ph ) $=
 ( id imori ) AAABC $.
 pm2.13 $p |- ( ph \/ -. -. -. ph ) $=
 ( wn notnot orri ) AABZBBECD $.
 pm2.621 $p |- ( ( ph -> ps ) -> ( ( ph \/ ps ) -> ps ) ) $=
 ( wi id idd jaod ) ABCZABBGDGBEF $.
 pm2.62 $p |- ( ( ph \/ ps ) -> ( ( ph -> ps ) -> ps ) ) $=
 ( wi wo pm2.621 com12 ) ABCABDBABEF $.
 pm2.68 $p |- ( ( ( ph -> ps ) -> ps ) -> ( ph \/ ps ) ) $=
 ( wi jarl orrd ) ABCBCABABBDE $.
 dfor2 $p |- ( ( ph \/ ps ) <-> ( ( ph -> ps ) -> ps ) ) $=
 ( wo wi pm2.62 pm2.68 impbii ) ABCABDBDABEABFG $.
 pm2.07 $p |- ( ph -> ( ph \/ ph ) ) $=
 ( olc ) AAB $.
 pm1.2 $p |- ( ( ph \/ ph ) -> ph ) $=
 ( id jaoi ) AAAABZDC $.
 oridm $p |- ( ( ph \/ ph ) <-> ph ) $=
 ( wo pm1.2 pm2.07 impbii ) AABAACADE $.
 pm4.25 $p |- ( ph <-> ( ph \/ ph ) ) $=
 ( wo oridm bicomi ) AABAACD $.
 pm2.4 $p |- ( ( ph \/ ( ph \/ ps ) ) -> ( ph \/ ps ) ) $=
 ( wo orc id jaoi ) AABCZGABDGEF $.
 pm2.41 $p |- ( ( ps \/ ( ph \/ ps ) ) -> ( ph \/ ps ) ) $=
 ( wo olc id jaoi ) BABCZGBADGEF $.
 ${
 orim12i.1 $e |- ( ph -> ps ) $.
 orim12i.2 $e |- ( ch -> th ) $.
 orim12i $p |- ( ( ph \/ ch ) -> ( ps \/ th ) ) $=
 ( wo orcd olcd jaoi ) ABDGCABDEHCDBFIJ $.
 $}
 ${
 orim1i.1 $e |- ( ph -> ps ) $.
 orim1i $p |- ( ( ph \/ ch ) -> ( ps \/ ch ) ) $=
 ( id orim12i ) ABCCDCEF $.
 orim2i $p |- ( ( ch \/ ph ) -> ( ch \/ ps ) ) $=
 ( id orim12i ) CCABCEDF $.
 $}
 ${
 orim12dALT.1 $e |- ( ph -> ( ps -> ch ) ) $.
 orim12dALT.2 $e |- ( ph -> ( th -> ta ) ) $.
 $( (New usage is discouraged.) $) 
 orim12dALT $p |- ( ph -> ( ( ps \/ th ) -> ( ch \/ ta ) ) ) $=
 ( wo wn wi pm2.53 con3d imim12d pm2.54 syl56 ) BDHBIZDJACIZEJCEHBDKAQPDEA
 BCFLGMCENO $.
 $}
 ${
 orbi2i.1 $e |- ( ph <-> ps ) $.
 orbi2i $p |- ( ( ch \/ ph ) <-> ( ch \/ ps ) ) $=
 ( wo biimpi orim2i biimpri impbii ) CAECBEABCABDFGBACABDHGI $.
 orbi1i $p |- ( ( ph \/ ch ) <-> ( ps \/ ch ) ) $=
 ( wo orcom orbi2i 3bitri ) ACECAECBEBCEACFABCDGCBFH $.
 $}
 ${
 orbi12i.1 $e |- ( ph <-> ps ) $.
 orbi12i.2 $e |- ( ch <-> th ) $.
 orbi12i $p |- ( ( ph \/ ch ) <-> ( ps \/ th ) ) $=
 ( wo orbi2i orbi1i bitri ) ACGADGBDGCDAFHABDEIJ $.
 $}
 ${
 bid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 orbi2d $p |- ( ph -> ( ( th \/ ps ) <-> ( th \/ ch ) ) ) $=
 ( wn wi wo imbi2d df-or 3bitr4g ) ADFZBGLCGDBHDCHABCLEIDBJDCJK $.
 orbi1d $p |- ( ph -> ( ( ps \/ th ) <-> ( ch \/ th ) ) ) $=
 ( wo orbi2d orcom 3bitr4g ) ADBFDCFBDFCDFABCDEGBDHCDHI $.
 $}
 orbi1 $p |- ( ( ph <-> ps ) -> ( ( ph \/ ch ) <-> ( ps \/ ch ) ) ) $=
 ( wb id orbi1d ) ABDZABCGEF $.
 ${
 bi12d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bi12d.2 $e |- ( ph -> ( th <-> ta ) ) $.
 orbi12d $p |- ( ph -> ( ( ps \/ th ) <-> ( ch \/ ta ) ) ) $=
 ( wo orbi1d orbi2d bitrd ) ABDHCDHCEHABCDFIADECGJK $.
 $}
 pm1.5 $p |- ( ( ph \/ ( ps \/ ch ) ) -> ( ps \/ ( ph \/ ch ) ) ) $=
 ( wo orc olcd olc orim2i jaoi ) ABACDZDBCDAJBACEFCJBCAGHI $.
 or12 $p |- ( ( ph \/ ( ps \/ ch ) ) <-> ( ps \/ ( ph \/ ch ) ) ) $=
 ( wo pm1.5 impbii ) ABCDDBACDDABCEBACEF $.
 orass $p |- ( ( ( ph \/ ps ) \/ ch ) <-> ( ph \/ ( ps \/ ch ) ) ) $=
 ( wo orcom or12 orbi2i 3bitri ) ABDZCDCIDACBDZDABCDZDICECABFJKACBEGH $.
 pm2.31 $p |- ( ( ph \/ ( ps \/ ch ) ) -> ( ( ph \/ ps ) \/ ch ) ) $=
 ( wo orass biimpri ) ABDCDABCDDABCEF $.
 pm2.32 $p |- ( ( ( ph \/ ps ) \/ ch ) -> ( ph \/ ( ps \/ ch ) ) ) $=
 ( wo orass biimpi ) ABDCDABCDDABCEF $.
 pm2.3 $p |- ( ( ph \/ ( ps \/ ch ) ) -> ( ph \/ ( ch \/ ps ) ) ) $=
 ( wo pm1.4 orim2i ) BCDCBDABCEF $.
 or32 $p |- ( ( ( ph \/ ps ) \/ ch ) <-> ( ( ph \/ ch ) \/ ps ) ) $=
 ( wo orass or12 orcom 3bitri ) ABDCDABCDDBACDZDIBDABCEABCFBIGH $.
 or4 $p |- ( ( ( ph \/ ps ) \/ ( ch \/ th ) ) <->
 ( ( ph \/ ch ) \/ ( ps \/ th ) ) ) $=
 ( wo or12 orbi2i orass 3bitr4i ) ABCDEZEZEACBDEZEZEABEJEACELEKMABCDFGABJHAC
 LHI $.
 or42 $p |- ( ( ( ph \/ ps ) \/ ( ch \/ th ) ) <->
 ( ( ph \/ ch ) \/ ( th \/ ps ) ) ) $=
 ( wo or4 orcom orbi2i bitri ) ABECDEEACEZBDEZEJDBEZEABCDFKLJBDGHI $.
 orordi $p |- ( ( ph \/ ( ps \/ ch ) ) <->
 ( ( ph \/ ps ) \/ ( ph \/ ch ) ) ) $=
 ( wo oridm orbi1i or4 bitr3i ) ABCDZDAADZIDABDACDDJAIAEFAABCGH $.
 orordir $p |- ( ( ( ph \/ ps ) \/ ch ) <->
 ( ( ph \/ ch ) \/ ( ps \/ ch ) ) ) $=
 ( wo oridm orbi2i or4 bitr3i ) ABDZCDICCDZDACDBCDDJCICEFABCCGH $.
 orimdi $p |- ( ( ph \/ ( ps -> ch ) )
 <-> ( ( ph \/ ps ) -> ( ph \/ ch ) ) ) $=
 ( wn wi wo imdi df-or imbi12i 3bitr4i ) ADZBCEZEKBEZKCEZEALFABFZACFZEKBCGAL
 HOMPNABHACHIJ $.
 pm2.76 $p |- ( ( ph \/ ( ps -> ch ) )
 -> ( ( ph \/ ps ) -> ( ph \/ ch ) ) ) $=
 ( wi wo orimdi biimpi ) ABCDEABEACEDABCFG $.
 pm2.85 $p |- ( ( ( ph \/ ps ) -> ( ph \/ ch ) )
 -> ( ph \/ ( ps -> ch ) ) ) $=
 ( wi wo orimdi biimpri ) ABCDEABEACEDABCFG $.
 pm2.75 $p |- ( ( ph \/ ps )
 -> ( ( ph \/ ( ps -> ch ) ) -> ( ph \/ ch ) ) ) $=
 ( wi wo pm2.76 com12 ) ABCDEABEACEABCFG $.
 pm4.78 $p |- ( ( ( ph -> ps ) \/ ( ph -> ch ) ) <->
 ( ph -> ( ps \/ ch ) ) ) $=
 ( wn wo wi orordi imor orbi12i 3bitr4ri ) ADZBCEZEKBEZKCEZEALFABFZACFZEKBCG
 ALHOMPNABHACHIJ $.
 biort $p |- ( ph -> ( ph <-> ( ph \/ ps ) ) ) $=
 ( wo id orc 2thd ) AAABCADABEF $.
 biorf $p |- ( -. ph -> ( ps <-> ( ph \/ ps ) ) ) $=
 ( wn wo olc orel1 impbid2 ) ACBABDBAEABFG $.
 biortn $p |- ( ph -> ( ps <-> ( -. ph \/ ps ) ) ) $=
 ( wn wo wb notnot biorf syl ) AACZCBIBDEAFIBGH $.
 ${
 biorfi.1 $e |- -. ph $.
 biorfi $p |- ( ps <-> ( ph \/ ps ) ) $=
 ( wn wo wb biorf ax-mp ) ADBABEFCABGH $.
 biorfri $p |- ( ps <-> ( ps \/ ph ) ) $=
 ( wo biorfi orcom bitri ) BABDBADABCEABFG $.
 $}
 pm2.26 $p |- ( -. ph \/ ( ( ph -> ps ) -> ps ) ) $=
 ( wi pm2.27 imori ) AABCBCABDE $.
 pm2.63 $p |- ( ( ph \/ ps ) -> ( ( -. ph \/ ps ) -> ps ) ) $=
 ( wo wn pm2.53 idd jaod ) ABCZADBBABEHBFG $.
 pm2.64 $p |- ( ( ph \/ ps ) -> ( ( ph \/ -. ps ) -> ph ) ) $=
 ( wn wo orel2 jao1i com12 ) ABCZDABDZAAHIBAEFG $.
 pm2.42 $p |- ( ( -. ph \/ ( ph -> ps ) ) -> ( ph -> ps ) ) $=
 ( wn wi pm2.21 id jaoi ) ACABDZHABEHFG $.
 pm5.11g $p |- ( ( ph -> ps ) \/ ( -. ph -> ch ) ) $=
 ( wi wn pm2.5g orri ) ABDAECDABCFG $.
 pm5.11 $p |- ( ( ph -> ps ) \/ ( -. ph -> ps ) ) $=
 ( pm5.11g ) ABBC $.
 pm5.12 $p |- ( ( ph -> ps ) \/ ( ph -> -. ps ) ) $=
 ( wi wn pm2.51 orri ) ABCABDCABEF $.
 pm5.14 $p |- ( ( ph -> ps ) \/ ( ps -> ch ) ) $=
 ( wi pm2.521g orri ) ABDBCDABCEF $.
 pm5.13 $p |- ( ( ph -> ps ) \/ ( ps -> ph ) ) $=
 ( pm5.14 ) ABAC $.
 pm5.55 $p |- ( ( ( ph \/ ps ) <-> ph ) \/ ( ( ph \/ ps ) <-> ps ) ) $=
 ( wo wb biort bicomd wn biorf nsyl5 orri ) ABCZADZKBDZALMAAKABEFAGBKABHFIJ
 $.
 pm4.72 $p |- ( ( ph -> ps ) <-> ( ps <-> ( ph \/ ps ) ) ) $=
 ( wi wo wb olc pm2.621 impbid2 orc biimpr syl5 impbii ) ABCZBABDZEZMBNBAFAB
 GHANOBABIBNJKL $.
 imimorb $p |- ( ( ( ps -> ch ) -> ( ph -> ch ) ) <->
 ( ph -> ( ps \/ ch ) ) ) $=
 ( wi wo bi2.04 dfor2 imbi2i bitr4i ) BCDZACDDAJCDZDABCEZDJACFLKABCGHI $.
 oibabs $p |- ( ( ( ph \/ ps ) -> ( ph <-> ps ) ) <-> ( ph <-> ps ) ) $=
 ( wo wb wi norbi id ja ax-1 impbii ) ABCZABDZELKLLABFLGHLKIJ $.
 orbidi $p |- ( ( ph \/ ( ps <-> ch ) ) <->
 ( ( ph \/ ps ) <-> ( ph \/ ch ) ) ) $=
 ( wn wb wi wo pm5.74 df-or bibi12i 3bitr4i ) ADZBCEZFLBFZLCFZEAMGABGZACGZEL
 BCHAMIPNQOABIACIJK $.
 pm5.7 $p |- ( ( ( ph \/ ch ) <-> ( ps \/ ch ) ) <->
 ( ch \/ ( ph <-> ps ) ) ) $=
 ( wb wo orbidi orcom bibi12i bitr2i ) CABDECAEZCBEZDACEZBCEZDCABFJLKMCAGCBG
 HI $.
 ${
 jaao.1 $e |- ( ph -> ( ps -> ch ) ) $.
 jaao.2 $e |- ( th -> ( ta -> ch ) ) $.
 jaao $p |- ( ( ph /\ th ) -> ( ( ps \/ ta ) -> ch ) ) $=
 ( wa wi adantr adantl jaod ) ADHBCEABCIDFJDECIAGKL $.
 jaoa $p |- ( ( ph \/ th ) -> ( ( ps /\ ta ) -> ch ) ) $=
 ( wa wi adantrd adantld jaoi ) ABEHCIDABCEFJDECBGKL $.
 $}
 ${
 jaoian.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 jaoian.2 $e |- ( ( th /\ ps ) -> ch ) $.
 jaoian $p |- ( ( ( ph \/ th ) /\ ps ) -> ch ) $=
 ( wo wi ex jaoi imp ) ADGBCABCHDABCEIDBCFIJK $.
 $}
 ${
 jaodan.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 jaodan.2 $e |- ( ( ph /\ th ) -> ch ) $.
 jaodan $p |- ( ( ph /\ ( ps \/ th ) ) -> ch ) $=
 ( wo ex jaod imp ) ABDGCABCDABCEHADCFHIJ $.
 jaodan.3 $e |- ( ph -> ( ps \/ th ) ) $.
 mpjaodan $p |- ( ph -> ch ) $=
 ( wo jaodan mpdan ) ABDHCGABCDEFIJ $.
 $}
 pm3.44 $p |- ( ( ( ps -> ph ) /\ ( ch -> ph ) )
 -> ( ( ps \/ ch ) -> ph ) ) $=
 ( wi id jaao ) BADZBACADZCGEHEF $.
 jao $p |- ( ( ph -> ps ) -> ( ( ch -> ps ) -> ( ( ph \/ ch ) -> ps ) ) ) $=
 ( wi wo pm3.44 ex ) ABDCBDACEBDBACFG $.
 jaob $p |- ( ( ( ph \/ ch ) -> ps ) <-> ( ( ph -> ps ) /\ ( ch -> ps ) ) ) $=
 ( wo wi wa pm2.67-2 olc imim1i jca pm3.44 impbii ) ACDZBEZABEZCBEZFNOPABCGC
 MBCAHIJBACKL $.
 ${
 jaodd.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 jaodd.2 $e |- ( ph -> ( ps -> ( ta -> th ) ) ) $.
 jaodd $p |- ( ph -> ( ps -> ( ( ch \/ ta ) -> th ) ) ) $=
 ( wi wo jao syl6c ) ABCDHEDHCEIDHFGCDEJK $.
 $}
 pm4.77 $p |- ( ( ( ps -> ph ) /\ ( ch -> ph ) ) <->
 ( ( ps \/ ch ) -> ph ) ) $=
 ( wo wi wa jaob bicomi ) BCDAEBAECAEFBACGH $.
 pm3.48 $p |- ( ( ( ph -> ps ) /\ ( ch -> th ) )
 -> ( ( ph \/ ch ) -> ( ps \/ th ) ) ) $=
 ( wi wo orc imim2i olc jaao ) ABEABDFZCDECBKABDGHDKCDBIHJ $.
 ${
 orim12d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 orim12d.2 $e |- ( ph -> ( th -> ta ) ) $.
 orim12d $p |- ( ph -> ( ( ps \/ th ) -> ( ch \/ ta ) ) ) $=
 ( wi wo pm3.48 syl2anc ) ABCHDEHBDICEIHFGBCDEJK $.
 $}
 ${
 orim12da.1 $e |- ( ( ph /\ ps ) -> th ) $.
 orim12da.2 $e |- ( ( ph /\ ch ) -> ta ) $.
 orim12da.3 $e |- ( ph -> ( ps \/ ch ) ) $.
 orim12da $p |- ( ph -> ( th \/ ta ) ) $=
 ( wo ex orim12d mpd ) ABCIDEIHABDCEABDFJACEGJKL $.
 $}
 ${
 orim1d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 orim1d $p |- ( ph -> ( ( ps \/ th ) -> ( ch \/ th ) ) ) $=
 ( idd orim12d ) ABCDDEADFG $.
 orim2d $p |- ( ph -> ( ( th \/ ps ) -> ( th \/ ch ) ) ) $=
 ( idd orim12d ) ADDBCADFEG $.
 $}
 orim2 $p |- ( ( ps -> ch ) -> ( ( ph \/ ps ) -> ( ph \/ ch ) ) ) $=
 ( wi id orim2d ) BCDZBCAGEF $.
 pm2.38 $p |- ( ( ps -> ch ) -> ( ( ps \/ ph ) -> ( ch \/ ph ) ) ) $=
 ( wi id orim1d ) BCDZBCAGEF $.
 pm2.36 $p |- ( ( ps -> ch ) -> ( ( ph \/ ps ) -> ( ch \/ ph ) ) ) $=
 ( wo wi pm1.4 pm2.38 syl5 ) ABDBADBCECADABFABCGH $.
 pm2.37 $p |- ( ( ps -> ch ) -> ( ( ps \/ ph ) -> ( ph \/ ch ) ) ) $=
 ( wi wo pm2.38 pm1.4 syl6 ) BCDBAECAEACEABCFCAGH $.
 pm2.81 $p |- ( ( ps -> ( ch -> th ) )
 -> ( ( ph \/ ps ) -> ( ( ph \/ ch ) -> ( ph \/ th ) ) ) ) $=
 ( wi wo orim2 pm2.76 syl6 ) BCDEZEABFAJFACFADFEABJGACDHI $.
 pm2.8 $p |- ( ( ph \/ ps ) -> ( ( -. ps \/ ch ) -> ( ph \/ ch ) ) ) $=
 ( wo wn pm2.53 con1d orim1d ) ABDZBEACIABABFGH $.
 pm2.73 $p |- ( ( ph -> ps )
 -> ( ( ( ph \/ ps ) \/ ch ) -> ( ps \/ ch ) ) ) $=
 ( wi wo pm2.621 orim1d ) ABDABEBCABFG $.
 pm2.74 $p |- ( ( ps -> ph )
 -> ( ( ( ph \/ ps ) \/ ch ) -> ( ph \/ ch ) ) ) $=
 ( wi wo orel2 ax-1 ja orim1d ) BADABEZACBAJADBAFAJGHI $.
 pm2.82 $p |- ( ( ( ph \/ ps ) \/ ch ) -> ( ( ( ph \/ -. ch ) \/ th )
 -> ( ( ph \/ ps ) \/ th ) ) ) $=
 ( wo wn pm2.24 orim2d jao1i orim1d ) ABEZCEACFZEZKDKCMCLBACBGHIJ $.
 pm4.39 $p |- ( ( ( ph <-> ch ) /\ ( ps <-> th ) ) ->
 ( ( ph \/ ps ) <-> ( ch \/ th ) ) ) $=
 ( wb wa simpl simpr orbi12d ) ACEZBDEZFACBDJKGJKHI $.
 animorl $p |- ( ( ph /\ ps ) -> ( ph \/ ch ) ) $=
 ( wa simpl orcd ) ABDACABEF $.
 animorr $p |- ( ( ph /\ ps ) -> ( ch \/ ps ) ) $=
 ( wa simpr olcd ) ABDBCABEF $.
 animorlr $p |- ( ( ph /\ ps ) -> ( ch \/ ph ) ) $=
 ( wa simpl olcd ) ABDACABEF $.
 animorrl $p |- ( ( ph /\ ps ) -> ( ps \/ ch ) ) $=
 ( wa simpr orcd ) ABDBCABEF $.
 ianor $p |- ( -. ( ph /\ ps ) <-> ( -. ph \/ -. ps ) ) $=
 ( wa wn wi wo imnan pm4.62 bitr3i ) ABCDABDZEADJFABGABHI $.
 anor $p |- ( ( ph /\ ps ) <-> -. ( -. ph \/ -. ps ) ) $=
 ( wa wn wo notnotb ianor xchbinx ) ABCZIDADBDEIFABGH $.
 ioran $p |- ( -. ( ph \/ ps ) <-> ( -. ph /\ -. ps ) ) $=
 ( wn wi wa wo pm4.65 pm4.64 xchnxbi ) ACZBDJBCEABFABGABHI $.
 pm4.52 $p |- ( ( ph /\ -. ps ) <-> -. ( -. ph \/ ps ) ) $=
 ( wn wa wi wo annim imor xchbinx ) ABCDABEACBFABGABHI $.
 pm4.53 $p |- ( -. ( ph /\ -. ps ) <-> ( -. ph \/ ps ) ) $=
 ( wn wo wa pm4.52 con2bii bicomi ) ACBDZABCEZCJIABFGH $.
 pm4.54 $p |- ( ( -. ph /\ ps ) <-> -. ( ph \/ -. ps ) ) $=
 ( wn wa wi wo df-an pm4.66 xchbinx ) ACZBDJBCZEAKFJBGABHI $.
 pm4.55 $p |- ( -. ( -. ph /\ ps ) <-> ( ph \/ -. ps ) ) $=
 ( wn wo wa pm4.54 con2bii bicomi ) ABCDZACBEZCJIABFGH $.
 pm4.56 $p |- ( ( -. ph /\ -. ps ) <-> -. ( ph \/ ps ) ) $=
 ( wo wn wa ioran bicomi ) ABCDADBDEABFG $.
 oran $p |- ( ( ph \/ ps ) <-> -. ( -. ph /\ -. ps ) ) $=
 ( wn wa wo pm4.56 con2bii ) ACBCDABEABFG $.
 pm4.57 $p |- ( -. ( -. ph /\ -. ps ) <-> ( ph \/ ps ) ) $=
 ( wo wn wa oran bicomi ) ABCADBDEDABFG $.
 pm3.1 $p |- ( ( ph /\ ps ) -> -. ( -. ph \/ -. ps ) ) $=
 ( wa wn wo anor biimpi ) ABCADBDEDABFG $.
 pm3.11 $p |- ( -. ( -. ph \/ -. ps ) -> ( ph /\ ps ) ) $=
 ( wa wn wo anor biimpri ) ABCADBDEDABFG $.
 pm3.12 $p |- ( ( -. ph \/ -. ps ) \/ ( ph /\ ps ) ) $=
 ( wn wo wa pm3.11 orri ) ACBCDABEABFG $.
 pm3.13 $p |- ( -. ( ph /\ ps ) -> ( -. ph \/ -. ps ) ) $=
 ( wn wo wa pm3.11 con1i ) ACBCDABEABFG $.
 pm3.14 $p |- ( ( -. ph \/ -. ps ) -> -. ( ph /\ ps ) ) $=
 ( wa wn wo pm3.1 con2i ) ABCADBDEABFG $.
 pm4.44 $p |- ( ph <-> ( ph \/ ( ph /\ ps ) ) ) $=
 ( wa wo orc id simpl jaoi impbii ) AAABCZDAJEAAJAFABGHI $.
 pm4.45 $p |- ( ph <-> ( ph /\ ( ph \/ ps ) ) ) $=
 ( wo orc pm4.71i ) AABCABDE $.
 orabs $p |- ( ph <-> ( ( ph \/ ps ) /\ ph ) ) $=
 ( wo orc pm4.71ri ) AABCABDE $.
 oranabs $p |- ( ( ( ph \/ -. ps ) /\ ps ) <-> ( ph /\ ps ) ) $=
 ( wn wo biortn orcom bitr2di pm5.32ri ) BABCZDZABAIADJBAEIAFGH $.
 pm5.61 $p |- ( ( ( ph \/ ps ) /\ -. ps ) <-> ( ph /\ -. ps ) ) $=
 ( wn wo orel2 orc impbid1 pm5.32ri ) BCZABDZAIJABAEABFGH $.
 pm5.6 $p |- ( ( ( ph /\ -. ps ) -> ch ) <-> ( ph -> ( ps \/ ch ) ) ) $=
 ( wn wa wi wo impexp df-or imbi2i bitr4i ) ABDZECFALCFZFABCGZFALCHNMABCIJK
 $.
 ${
 orcanai.1 $e |- ( ph -> ( ps \/ ch ) ) $.
 orcanai $p |- ( ( ph /\ -. ps ) -> ch ) $=
 ( wn ord imp ) ABECABCDFG $.
 $}
 ${
 orsild.1 $e |- ( ph -> -. ( ps \/ ch ) ) $.
 orsild $p |- ( ph -> -. ps ) $=
 ( wn wo wa ioran sylib simpld ) ABEZCEZABCFEKLGDBCHIJ $.
 orsird $p |- ( ph -> -. ch ) $=
 ( wn wo wa ioran sylib simprd ) ABEZCEZABCFEKLGDBCHIJ $.
 $}
 pm4.79 $p |- ( ( ( ps -> ph ) \/ ( ch -> ph ) ) <->
 ( ( ps /\ ch ) -> ph ) ) $=
 ( wi wo wa id jaoa wn simplim pm3.3 syl5 orrd impbii ) BADZCADZEBCFADZOBAPC
 OGPGHQOPOIBQPBAJBCAKLMN $.
 pm5.53 $p |- ( ( ( ( ph \/ ps ) \/ ch ) -> th ) <->
 ( ( ( ph -> th ) /\ ( ps -> th ) ) /\ ( ch -> th ) ) ) $=
 ( wo wi wa jaob bianbi ) ABEZCEDFJDFCDFADFBDFGJDCHADBHI $.
 ordi $p |- ( ( ph \/ ( ps /\ ch ) ) <-> ( ( ph \/ ps ) /\ ( ph \/ ch ) ) ) $=
 ( wn wa wi wo jcab df-or anbi12i 3bitr4i ) ADZBCEZFLBFZLCFZEAMGABGZACGZELBC
 HAMIPNQOABIACIJK $.
 ordir $p |- ( ( ( ph /\ ps ) \/ ch ) <->
 ( ( ph \/ ch ) /\ ( ps \/ ch ) ) ) $=
 ( wa wo ordi orcom anbi12i 3bitr4i ) CABDZECAEZCBEZDJCEACEZBCEZDCABFJCGMKNL
 ACGBCGHI $.
 andi $p |- ( ( ph /\ ( ps \/ ch ) ) <-> ( ( ph /\ ps ) \/ ( ph /\ ch ) ) ) $=
 ( wo wa orc olc jaodan anim2i jaoi impbii ) ABCDZEZABEZACEZDZABPCNOFONGHNMO
 BLABCFICLACBGIJK $.
 andir $p |- ( ( ( ph \/ ps ) /\ ch ) <->
 ( ( ph /\ ch ) \/ ( ps /\ ch ) ) ) $=
 ( wo wa andi ancom orbi12i 3bitr4i ) CABDZECAEZCBEZDJCEACEZBCEZDCABFJCGMKNL
 ACGBCGHI $.
 orddi $p |- ( ( ( ph /\ ps ) \/ ( ch /\ th ) ) <->
 ( ( ( ph \/ ch ) /\ ( ph \/ th ) ) /\
 ( ( ps \/ ch ) /\ ( ps \/ th ) ) ) ) $=
 ( wa wo ordir ordi anbi12i bitri ) ABECDEZFAKFZBKFZEACFADFEZBCFBDFEZEABKGLN
 MOACDHBCDHIJ $.
 anddi $p |- ( ( ( ph \/ ps ) /\ ( ch \/ th ) ) <->
 ( ( ( ph /\ ch ) \/ ( ph /\ th ) ) \/
 ( ( ps /\ ch ) \/ ( ps /\ th ) ) ) ) $=
 ( wo wa andir andi orbi12i bitri ) ABECDEZFAKFZBKFZEACFADFEZBCFBDFEZEABKGLN
 MOACDHBCDHIJ $.
 pm5.17 $p |- ( ( ( ph \/ ps ) /\ -. ( ph /\ ps ) ) <-> ( ph <-> -. ps ) ) $=
 ( wn wb wi wa wo bicom dfbi2 orcom df-or bitr2i imnan anbi12i 3bitrri ) ABC
 ZDPADPAEZAPEZFABGZABFCZFAPHPAIQSRTSBAGQABJBAKLABMNO $.
 pm5.15 $p |- ( ( ph <-> ps ) \/ ( ph <-> -. ps ) ) $=
 ( wb wn xor3 biimpi orri ) ABCZABDCZHDIABEFG $.
 pm5.16 $p |- -. ( ( ph <-> ps ) /\ ( ph <-> -. ps ) ) $=
 ( wb wn wi wa pm5.18 biimpi imnan mpbi ) ABCZABDCZDZEKLFDKMABGHKLIJ $.
 xor $p |- ( -. ( ph <-> ps ) <->
 ( ( ph /\ -. ps ) \/ ( ps /\ -. ph ) ) ) $=
 ( wn wa wo wb wi iman anbi12i dfbi2 ioran 3bitr4ri con1bii ) ABCDZBACDZEZAB
 FZABGZBAGZDNCZOCZDQPCRTSUAABHBAHIABJNOKLM $.
 nbi2 $p |- ( -. ( ph <-> ps ) <-> ( ( ph \/ ps ) /\ -. ( ph /\ ps ) ) ) $=
 ( wb wn wo wa xor3 pm5.17 bitr4i ) ABCDABDCABEABFDFABGABHI $.
 xordi $p |- ( ( ph /\ -. ( ps <-> ch ) ) <->
 -. ( ( ph /\ ps ) <-> ( ph /\ ch ) ) ) $=
 ( wb wn wa wi annim pm5.32 xchbinx ) ABCDZEFAKGABFACFDAKHABCIJ $.
 pm5.54 $p |- ( ( ( ph /\ ps ) <-> ph ) \/ ( ( ph /\ ps ) <-> ps ) ) $=
 ( wa wb iba bicomd adantl pm5.21ni orri ) ABCZADZJBDJKBBKABAJBAEFZGLHI $.
 pm5.62 $p |- ( ( ( ph /\ ps ) \/ -. ps ) <-> ( ph \/ -. ps ) ) $=
 ( wa wn wo exmid ordir mpbiran2 ) ABCBDZEAIEBIEBFABIGH $.
 pm5.63 $p |- ( ( ph \/ ps ) <-> ( ph \/ ( -. ph /\ ps ) ) ) $=
 ( wn wa wo exmid ordi mpbiran bicomi ) AACZBDEZABEZKAJELAFAJBGHI $.
 ${
 niabn.1 $e |- ph $.
 niabn $p |- ( -. ps -> ( ( ch /\ ps ) <-> -. ph ) ) $=
 ( wa wn simpr pm2.24i pm5.21ni ) CBEBAFCBGABDHI $.
 $}
 ${
 ninba.1 $e |- ph $.
 ninba $p |- ( -. ps -> ( -. ph <-> ( ch /\ ps ) ) ) $=
 ( wn wa niabn bicomd ) BECBFAEABCDGH $.
 $}
 pm4.43 $p |- ( ph <-> ( ( ph \/ ps ) /\ ( ph \/ -. ps ) ) ) $=
 ( wn wa wo pm3.24 biorfri ordi bitri ) AABBCZDZEABEAJEDKABFGABJHI $.
 pm4.82 $p |- ( ( ( ph -> ps ) /\ ( ph -> -. ps ) ) <-> -. ph ) $=
 ( wi wn wa pm2.65 imp pm2.21 jca impbii ) ABCZABDZCZEADZKMNABFGNKMABHALHIJ
 $.
 pm4.83 $p |- ( ( ( ph -> ps ) /\ ( -. ph -> ps ) ) <-> ps ) $=
 ( wn wo wi wa exmid a1bi jaob bitr2i ) BAACZDZBEABEKBEFLBAGHABKIJ $.
 pclem6 $p |- ( ( ph <-> ( ps /\ -. ph ) ) -> -. ps ) $=
 ( wn wa wb ibar nbbn sylib con2i ) BABACZDZEZBJKELCBJFAKGHI $.
 bigolden $p |- ( ( ( ph /\ ps ) <-> ph ) <-> ( ps <-> ( ph \/ ps ) ) ) $=
 ( wi wa wb wo pm4.71 pm4.72 bicom 3bitr3ri ) ABCAABDZEBABFEKAEABGABHAKIJ $.
 pm5.71 $p |- ( ( ps -> -. ch ) -> ( ( ( ph \/ ps ) /\ ch ) <->
 ( ph /\ ch ) ) ) $=
 ( wn wo wa wb orel2 orc impbid1 anbi1d pm2.21 pm5.32rd ja ) BCDZABEZCFACFGB
 DZPACQPABAHABIJKOCPACPAGLMN $.
 pm5.75 $p |- ( ( ( ch -> -. ps ) /\ ( ph <-> ( ps \/ ch ) ) )
 -> ( ( ph /\ -. ps ) <-> ch ) ) $=
 ( wo wb wn wa wi anbi1 biorf bicomd pm5.32ri bitrdi abai rbaib sylan9bbr )
 ABCDZEZABFZGZCSGZCSHZCRTQSGUAAQSISQCSCQBCJKLMUACUBCSNOP $.
 ${
 ecase2d.1 $e |- ( ph -> ps ) $.
 ecase2d.2 $e |- ( ph -> -. ( ps /\ ch ) ) $.
 ecase2d.3 $e |- ( ph -> -. ( ps /\ th ) ) $.
 ecase2d.4 $e |- ( ph -> ( ta \/ ( ch \/ th ) ) ) $.
 ecase2d $p |- ( ph -> ta ) $=
 ( wn mpnanrd wo ord mtord notnotrd ) AEAEJCDABCFGKABDFHKAECDLIMNO $.
 $}
 ${
 ecase3.1 $e |- ( ph -> ch ) $.
 ecase3.2 $e |- ( ps -> ch ) $.
 ecase3.3 $e |- ( -. ( ph \/ ps ) -> ch ) $.
 ecase3 $p |- ch $=
 ( wo jaoi pm2.61i ) ABGCACBDEHFI $.
 $}
 ${
 ecase.1 $e |- ( -. ph -> ch ) $.
 ecase.2 $e |- ( -. ps -> ch ) $.
 ecase.3 $e |- ( ( ph /\ ps ) -> ch ) $.
 ecase $p |- ch $=
 ( ex pm2.61nii ) ABCABCFGDEH $.
 $}
 ${
 ecase3d.1 $e |- ( ph -> ( ps -> th ) ) $.
 ecase3d.2 $e |- ( ph -> ( ch -> th ) ) $.
 ecase3d.3 $e |- ( ph -> ( -. ( ps \/ ch ) -> th ) ) $.
 ecase3d $p |- ( ph -> th ) $=
 ( wo jaod pm2.61d ) ABCHDABDCEFIGJ $.
 $}
 ${
 ecased.1 $e |- ( ph -> ( -. ps -> th ) ) $.
 ecased.2 $e |- ( ph -> ( -. ch -> th ) ) $.
 ecased.3 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 ecased $p |- ( ph -> th ) $=
 ( wn wo wa pm3.11 syl5 ecase3d ) ABHZCHZDEFNOIHBCJADBCKGLM $.
 $}
 ${
 ecase3ad.1 $e |- ( ph -> ( ps -> th ) ) $.
 ecase3ad.2 $e |- ( ph -> ( ch -> th ) ) $.
 ecase3ad.3 $e |- ( ph -> ( ( -. ps /\ -. ch ) -> th ) ) $.
 ecase3ad $p |- ( ph -> th ) $=
 ( imp wn wa pm2.61ddan ) ABCDABDEHACDFHABICIJDGHK $.
 $}
 ${
 ccase.1 $e |- ( ( ph /\ ps ) -> ta ) $.
 ccase.2 $e |- ( ( ch /\ ps ) -> ta ) $.
 ccase.3 $e |- ( ( ph /\ th ) -> ta ) $.
 ccase.4 $e |- ( ( ch /\ th ) -> ta ) $.
 ccase $p |- ( ( ( ph \/ ch ) /\ ( ps \/ th ) ) -> ta ) $=
 ( wo jaoian jaodan ) ACJBEDABECFGKADECHIKL $.
 $}
 ${
 ccased.1 $e |- ( ph -> ( ( ps /\ ch ) -> et ) ) $.
 ccased.2 $e |- ( ph -> ( ( th /\ ch ) -> et ) ) $.
 ccased.3 $e |- ( ph -> ( ( ps /\ ta ) -> et ) ) $.
 ccased.4 $e |- ( ph -> ( ( th /\ ta ) -> et ) ) $.
 ccased $p |- ( ph -> ( ( ( ps \/ th ) /\ ( ch \/ ta ) ) -> et ) ) $=
 ( wo wa wi com12 ccase ) BDKCEKLAFBCDEAFMABCLFGNADCLFHNABELFINADELFJNON
 $.
 $}
 ${
 ccase2.1 $e |- ( ( ph /\ ps ) -> ta ) $.
 ccase2.2 $e |- ( ch -> ta ) $.
 ccase2.3 $e |- ( th -> ta ) $.
 ccase2 $p |- ( ( ( ph \/ ch ) /\ ( ps \/ th ) ) -> ta ) $=
 ( adantr adantl ccase ) ABCDEFCEBGIDEAHJDECHJK $.
 $}
 ${
 4cases.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 4cases.2 $e |- ( ( ph /\ -. ps ) -> ch ) $.
 4cases.3 $e |- ( ( -. ph /\ ps ) -> ch ) $.
 4cases.4 $e |- ( ( -. ph /\ -. ps ) -> ch ) $.
 4cases $p |- ch $=
 ( pm2.61ian wn pm2.61i ) BCABCDFHABICEGHJ $.
 $}
 ${
 4casesdan.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 4casesdan.2 $e |- ( ( ph /\ ( ps /\ -. ch ) ) -> th ) $.
 4casesdan.3 $e |- ( ( ph /\ ( -. ps /\ ch ) ) -> th ) $.
 4casesdan.4 $e |- ( ( ph /\ ( -. ps /\ -. ch ) ) -> th ) $.
 4casesdan $p |- ( ph -> th ) $=
 ( wi wa expcom wn 4cases ) BCADIABCJDEKABCLZJDFKABLZCJDGKAONJDHKM $.
 $}
 ${
 cases.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 cases.2 $e |- ( -. ph -> ( ps <-> th ) ) $.
 cases $p |- ( ps <-> ( ( ph /\ ch ) \/ ( -. ph /\ th ) ) ) $=
 ( wn wo wa exmid biantrur andir pm5.32i orbi12i 3bitri ) BAAGZHZBIABIZPBI
 ZHACIZPDIZHQBAJKAPBLRTSUAABCEMPBDFMNO $.
 $}
 dedlem0a $p |- ( ph -> ( ps <-> ( ( ch -> ph ) -> ( ps /\ ph ) ) ) ) $=
 ( wa wi iba wb biimt jarri bitrd ) ABBADZCAEZKEZABFCAKMGLKHIJ $.
 dedlem0b $p |- ( -. ph -> ( ps <-> ( ( ps -> ph ) -> ( ch /\ ph ) ) ) ) $=
 ( wn wi wa pm2.21 imim2d com23 simpr imim12i con1d com12 impbid ) ADZBBAEZC
 AFZEZOPBQOAQBAQGHIROBRBABDPQABAGCAJKLMN $.
 dedlema $p |- ( ph -> ( ps <-> ( ( ps /\ ph ) \/ ( ch /\ -. ph ) ) ) ) $=
 ( wa wn wo orc expcom wi simpl a1i pm2.24 adantld jaod impbid ) ABBADZCAEZD
 ZFZBASPRGHAPBRPBIABAJKAQBCABLMNO $.
 dedlemb $p |- ( -. ph -> ( ch <-> ( ( ps /\ ph ) \/ ( ch /\ -. ph ) ) ) ) $=
 ( wn wa wo olc expcom pm2.21 adantld wi simpl a1i jaod impbid ) ADZCBAEZCPE
 ZFZCPSRQGHPQCRPACBACIJRCKPCPLMNO $.
 cases2 $p |- ( ( ( ph /\ ps ) \/ ( -. ph /\ ch ) )
 <-> ( ( ph -> ps ) /\ ( -. ph -> ch ) ) ) $=
 ( wa wn wo wi pm4.83 dedlema pm5.74i dedlemb anbi12i ancom orbi12i 3bitr4ri
 ) ABADZCAEZDZFZGZQSGZDSABGZQCGZDABDZQCDZFASHUBTUCUAABSABCIJQCSABCKJLUDPUERA
 BMQCMNO $.
 $( (New usage is discouraged.) $) 
 cases2ALT $p |- ( ( ( ph /\ ps ) \/ ( -. ph /\ ch ) )
 <-> ( ( ph -> ps ) /\ ( -. ph -> ch ) ) ) $=
 ( wa wn wo wi pm3.4 pm2.24 adantr pm2.21 jaoi pm2.27 imdistani orcd adantrr
 jca olcd adantrl pm2.61ian impbii ) ABDZAEZCDZFZABGZUCCGZDZUBUHUDUBUFUGABHA
 UGBACIJQUDUFUGUCUFCABKJUCCHQLAUHUEAUFUEUGAUFDUBUDAUFBABMNOPUCUGUEUFUCUGDUDU
 BUCUGCUCCMNRSTUA $.
 dfbi3 $p |- ( ( ph <-> ps ) <-> ( ( ph /\ ps ) \/ ( -. ph /\ -. ps ) ) ) $=
 ( wi wa wn wb wo con34b anbi2i dfbi2 cases2 3bitr4i ) ABCZBACZDMAEZBEZCZDAB
 FABDOPDGNQMBAHIABJABPKL $.
 pm5.24 $p |- ( -. ( ( ph /\ ps ) \/ ( -. ph /\ -. ps ) ) <->
 ( ( ph /\ -. ps ) \/ ( ps /\ -. ph ) ) ) $=
 ( wb wn wa wo xor dfbi3 xchnxbi ) ABCABDZEBADZEFABEKJEFABGABHI $.
 4exmid $p |- ( ( ( ph /\ ps ) \/ ( -. ph /\ -. ps ) )
 \/ ( ( ph /\ -. ps ) \/ ( ps /\ -. ph ) ) ) $=
 ( wa wn wo pm5.24 biimpi orri ) ABCADZBDZCEZAJCBICEZKDLABFGH $.
 consensus $p |- ( ( ( ( ph /\ ps ) \/ ( -. ph /\ ch ) ) \/ ( ps /\ ch ) ) <->
 ( ( ph /\ ps ) \/ ( -. ph /\ ch ) ) ) $=
 ( wa wn wo id orc adantrr olc adantrl pm2.61ian jaoi impbii ) ABDZAEZCDZFZB
 CDZFRRRSRGASRABRCOQHIPCRBQOJKLMRSHN $.
 pm4.42 $p |- ( ph <-> ( ( ph /\ ps ) \/ ( ph /\ -. ps ) ) ) $=
 ( wa wn wo wb dedlema dedlemb pm2.61i ) BAABCABDCEFBAAGBAAHI $.
 ${
 prlem1.1 $e |- ( ph -> ( et <-> ch ) ) $.
 prlem1.2 $e |- ( ps -> -. th ) $.
 prlem1 $p |- ( ph -> ( ps ->
 ( ( ( ps /\ ch ) \/ ( th /\ ta ) ) -> et ) ) ) $=
 ( wa wo wi biimprd adantld pm2.21d adantrd jaao ex ) ABBCIZDEIZJFKARFBSAC
 FBAFCGLMBDFEBDFHNOPQ $.
 $}
 prlem2 $p |- ( ( ( ph /\ ps ) \/ ( ch /\ th ) ) <->
 ( ( ph \/ ch ) /\ ( ( ph /\ ps ) \/ ( ch /\ th ) ) ) ) $=
 ( wa wo simpl orim12i pm4.71ri ) ABEZCDEZFACFJAKCABGCDGHI $.
 ${
 oplem1.1 $e |- ( ph -> ( ps \/ ch ) ) $.
 oplem1.2 $e |- ( ph -> ( th \/ ta ) ) $.
 oplem1.3 $e |- ( ps <-> th ) $.
 oplem1.4 $e |- ( ch -> ( th <-> ta ) ) $.
 oplem1 $p |- ( ph -> ps ) $=
 ( wn wa notbii ord biimtrrid jcad biimpar syl6 pm2.18d sylibr ) ADBADADJZ
 CEKDATCETBJACBDHLABCFMNADEGMOCDEIPQRHS $.
 $}
 dn1 $p |- ( -. ( -. ( -. ( ph \/ ps ) \/ ch ) \/
 -. ( ph \/ -. ( -. ch \/ -. ( ch \/ th ) ) ) ) <-> ch ) $=
 ( wo wn wa pm2.45 imnan mpbi biorfri orcom ordir 3bitri pm4.45 bitri orbi2i
 wi anor anbi2i 3bitrri ) CABEFZCEZACEZGZUCACFCDEZFEFZEZGUCFUHFEFCCUBAGZEUIC
 EUEUICUBAFRUIFABHUBAIJKCUILUBACMNUDUHUCCUGACCUFGUGCDOCUFSPQTUCUHSUA $.
 bianir $p |- ( ( ph /\ ( ps <-> ph ) ) -> ps ) $=
 ( wb biimpr impcom ) BACABBADE $.
 ${
 jaoi2.1 $e |- ( ( ph \/ ( -. ph /\ ch ) ) -> ps ) $.
 jaoi2 $p |- ( ( ph \/ ch ) -> ps ) $=
 ( wo wn wa pm5.63 sylbi ) ACEAAFCGEBACHDI $.
 $}
 ${
 jaoi3.1 $e |- ( ph -> ps ) $.
 jaoi3.2 $e |- ( ( -. ph /\ ch ) -> ps ) $.
 jaoi3 $p |- ( ( ph \/ ch ) -> ps ) $=
 ( wn wa jaoi jaoi2 ) ABCABAFCGDEHI $.
 $}
 ornld $p |- ( ph -> ( ( ( ph -> ( th \/ ta ) ) /\ -. th ) -> ta ) ) $=
 ( wo wi wn wa pm3.35 ord expimpd ) AABCDZEZBFCALGBCAKHIJ $.
 $c , $.
 $c if- $.
 wif $a wff if- ( ph , ps , ch ) $.
 df-ifp $a |-
 ( if- ( ph , ps , ch ) <-> ( ( ph /\ ps ) \/ ( -. ph /\ ch ) ) ) $.
 dfifp2 $p |-
 ( if- ( ph , ps , ch ) <-> ( ( ph -> ps ) /\ ( -. ph -> ch ) ) ) $=
 ( wif wa wn wo wi df-ifp cases2 bitri ) ABCDABEAFZCEGABHLCHEABCIABCJK $.
 dfifp3 $p |- ( if- ( ph , ps , ch ) <-> ( ( ph -> ps ) /\ ( ph \/ ch ) ) ) $=
 ( wif wi wn wa wo dfifp2 pm4.64 anbi2i bitri ) ABCDABEZAFCEZGMACHZGABCINOMA
 CJKL $.
 dfifp4 $p |-
 ( if- ( ph , ps , ch ) <-> ( ( -. ph \/ ps ) /\ ( ph \/ ch ) ) ) $=
 ( wif wi wo wn dfifp3 imor bianbi ) ABCDABEACFAGBFABCHABIJ $.
 dfifp5 $p |-
 ( if- ( ph , ps , ch ) <-> ( ( -. ph \/ ps ) /\ ( -. ph -> ch ) ) ) $=
 ( wif wi wn wo dfifp2 imor bianbi ) ABCDABEAFZCEKBGABCHABIJ $.
 dfifp6 $p |-
 ( if- ( ph , ps , ch ) <-> ( ( ph /\ ps ) \/ -. ( ch -> ph ) ) ) $=
 ( wif wa wn wo wi df-ifp ancom annim bitri orbi2i ) ABCDABEZAFZCEZGNCAHFZGA
 BCIPQNPCOEQOCJCAKLML $.
 dfifp7 $p |- ( if- ( ph , ps , ch ) <-> ( ( ch -> ph ) -> ( ph /\ ps ) ) ) $=
 ( wa wi wn wo wif orcom dfifp6 imor 3bitr4i ) ABDZCAEZFZGOMGABCHNMEMOIABCJN
 MKL $.
 ifpdfbi $p |- ( ( ph <-> ps ) <-> if- ( ph , ps , -. ps ) ) $=
 ( wb wa wn wo wif dfbi3 df-ifp bitr4i ) ABCABDAEBEZDFABKGABHABKIJ $.
 $( (New usage is discouraged.) $) 
 ifpdfbiOLD $p |- ( ( ph <-> ps ) <-> if- ( ph , ps , -. ps ) ) $=
 ( wi wa wn wb wif con34b anbi2i dfbi2 dfifp2 3bitr4i ) ABCZBACZDMAEBEZCZDAB
 FABOGNPMBAHIABJABOKL $.
 anifp $p |- ( ( ps /\ ch ) -> if- ( ph , ps , ch ) ) $=
 ( wa wn wo wif olc anim12i dfifp4 sylibr ) BCDAEZBFZACFZDABCGBMCNBLHCAHIABC
 JK $.
 ifpor $p |- ( if- ( ph , ps , ch ) -> ( ps \/ ch ) ) $=
 ( wif wa wn wo df-ifp simpr orim12i sylbi ) ABCDABEZAFZCEZGBCGABCHLBNCABIMC
 IJK $.
 ifpn $p |- ( if- ( ph , ps , ch ) <-> if- ( -. ph , ch , ps ) ) $=
 ( wn wo wi wa wif ancom dfifp5 dfifp3 3bitr4i ) ADZBEZMCFZGONGABCHMCBHNOIAB
 CJMCBKL $.
 ifptru $p |- ( ph -> ( if- ( ph , ps , ch ) <-> ps ) ) $=
 ( wi wif biimt wo wa orc biantrud dfifp3 bitr4di bitr2d ) ABABDZABCEZABFANN
 ACGZHOAPNACIJABCKLM $.
 ifpfal $p |- ( -. ph -> ( if- ( ph , ps , ch ) <-> ch ) ) $=
 ( wif wn ifpn ifptru bitrid ) ABCDAEZCBDICABCFICBGH $.
 ifpid $p |- ( if- ( ph , ps , ps ) <-> ps ) $=
 ( wif wb ifptru ifpfal pm2.61i ) AABBCBDABBEABBFG $.
 ${
 casesifp.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 casesifp.2 $e |- ( -. ph -> ( ps <-> th ) ) $.
 casesifp $p |- ( ps <-> if- ( ph , ch , th ) ) $=
 ( wa wn wo wif cases df-ifp bitr4i ) BACGAHDGIACDJABCDEFKACDLM $.
 $}
 ${
 ifpbi123d.1 $e |- ( ph -> ( ps <-> ta ) ) $.
 ifpbi123d.2 $e |- ( ph -> ( ch <-> et ) ) $.
 ifpbi123d.3 $e |- ( ph -> ( th <-> ze ) ) $.
 ifpbi123d $p |- ( ph -> ( if- ( ps , ch , th )
 <-> if- ( ta , et , ze ) ) ) $=
 ( wi wo wa wif imbi12d orbi12d anbi12d dfifp3 3bitr4g ) ABCKZBDLZMEFKZEGL
 ZMBCDNEFGNATUBUAUCABECFHIOABEDGHJPQBCDREFGRS $.
 $}
 ${
 ifpbi23d.1 $e |- ( ph -> ( ch <-> et ) ) $.
 ifpbi23d.2 $e |- ( ph -> ( th <-> ze ) ) $.
 ifpbi23d $p |- ( ph -> ( if- ( ps , ch , th )
 <-> if- ( ps , et , ze ) ) ) $=
 ( biidd ifpbi123d ) ABCDBEFABIGHJ $.
 $}
 ${
 ifpimpda.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 ifpimpda.2 $e |- ( ( ph /\ -. ps ) -> th ) $.
 ifpimpda $p |- ( ph -> if- ( ps , ch , th ) ) $=
 ( wi wn wif ex dfifp2 sylanbrc ) ABCGBHZDGBCDIABCEJAMDFJBCDKL $.
 $}
 ${
 1fpid3.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 1fpid3 $p |- ( if- ( ph , ps , ch ) -> ch ) $=
 ( wif wa wn wo df-ifp simpr jaoi sylbi ) ABCEABFZAGZCFZHCABCIMCODNCJKL $.
 $}
 ${
 elimh.1 $e |- ( ( if- ( ch , ph , ps ) <-> ph ) -> ( ta <-> ch ) ) $.
 elimh.2 $e |- ( ( if- ( ch , ph , ps ) <-> ps ) -> ( ta <-> th ) ) $.
 elimh.3 $e |- th $.
 elimh $p |- ta $=
 ( wif wb ifptru syl ibir wn ifpfal mpbiri pm2.61i ) CECECCABIZAJECJCABKFL
 MCNZEDHSRBJEDJCABOGLPQ $.
 $}
 ${
 dedt.1 $e |- ( ( if- ( ch , ph , ps ) <-> ph ) -> ( ta <-> th ) ) $.
 dedt.2 $e |- ta $.
 dedt $p |- ( ch -> th ) $=
 ( wif wb ifptru mpbii syl ) CCABHAIZDCABJMEDGFKL $.
 $}
 $( (New usage is discouraged.) $) 
 con3ALT $p |- ( ( ph -> ps ) -> ( -. ps -> -. ph ) ) $=
 ( wi wn wif wb id notbid imbi1d imbi2 elimh con3i dedt ) BAABCZBDZADZCNBAEZ
 DZPCQBFZROPSQBSGHIAQBANAACAQCQBAJQAAJAGKLM $.
 w3o $a wff ( ph \/ ps \/ ch ) $.
 w3a $a wff ( ph /\ ps /\ ch ) $.
 df-3or $a |- ( ( ph \/ ps \/ ch ) <-> ( ( ph \/ ps ) \/ ch ) ) $.
 df-3an $a |- ( ( ph /\ ps /\ ch ) <-> ( ( ph /\ ps ) /\ ch ) ) $.
 3orass $p |- ( ( ph \/ ps \/ ch ) <-> ( ph \/ ( ps \/ ch ) ) ) $=
 ( w3o wo df-3or orass bitri ) ABCDABECEABCEEABCFABCGH $.
 3orel1 $p |- ( -. ph -> ( ( ph \/ ps \/ ch ) -> ( ps \/ ch ) ) ) $=
 ( w3o wo wn 3orass orel1 biimtrid ) ABCDABCEZEAFJABCGAJHI $.
 3orrot $p |- ( ( ph \/ ps \/ ch ) <-> ( ps \/ ch \/ ph ) ) $=
 ( wo w3o orcom 3orass df-3or 3bitr4i ) ABCDZDJADABCEBCAEAJFABCGBCAHI $.
 3orcoma $p |- ( ( ph \/ ps \/ ch ) <-> ( ps \/ ph \/ ch ) ) $=
 ( wo w3o or12 3orass 3bitr4i ) ABCDDBACDDABCEBACEABCFABCGBACGH $.
 3orcomb $p |- ( ( ph \/ ps \/ ch ) <-> ( ph \/ ch \/ ps ) ) $=
 ( w3o 3orcoma 3orrot bitri ) ABCDBACDACBDABCEBACFG $.
 3anass $p |- ( ( ph /\ ps /\ ch ) <-> ( ph /\ ( ps /\ ch ) ) ) $=
 ( w3a wa df-3an anass bitri ) ABCDABECEABCEEABCFABCGH $.
 3anan12 $p |- ( ( ph /\ ps /\ ch ) <-> ( ps /\ ( ph /\ ch ) ) ) $=
 ( w3a wa 3anass an12 bitri ) ABCDABCEEBACEEABCFABCGH $.
 3anan32 $p |- ( ( ph /\ ps /\ ch ) <-> ( ( ph /\ ch ) /\ ps ) ) $=
 ( w3a wa 3anan12 biancomi ) ABCDACEBABCFG $.
 $( (New usage is discouraged.) $) 
 3anan32OLD $p |- ( ( ph /\ ps /\ ch ) <-> ( ( ph /\ ch ) /\ ps ) ) $=
 ( w3a wa df-3an an32 bitri ) ABCDABECEACEBEABCFABCGH $.
 3ancoma $p |- ( ( ph /\ ps /\ ch ) <-> ( ps /\ ph /\ ch ) ) $=
 ( w3a wa 3anan12 3anass bitr4i ) ABCDBACEEBACDABCFBACGH $.
 3ancomb $p |- ( ( ph /\ ps /\ ch ) <-> ( ph /\ ch /\ ps ) ) $=
 ( w3a wa df-3an 3anan32 bitr4i ) ABCDABECEACBDABCFACBGH $.
 3anrot $p |- ( ( ph /\ ps /\ ch ) <-> ( ps /\ ch /\ ph ) ) $=
 ( w3a 3ancoma 3ancomb bitri ) ABCDBACDBCADABCEBACFG $.
 3anrev $p |- ( ( ph /\ ps /\ ch ) <-> ( ch /\ ps /\ ph ) ) $=
 ( w3a 3ancoma 3anrot bitr4i ) ABCDBACDCBADABCECBAFG $.
 anandi3 $p |- ( ( ph /\ ps /\ ch ) <-> ( ( ph /\ ps ) /\ ( ph /\ ch ) ) ) $=
 ( w3a wa 3anass anandi bitri ) ABCDABCEEABEACEEABCFABCGH $.
 anandi3r $p |- ( ( ph /\ ps /\ ch ) <-> ( ( ph /\ ps ) /\ ( ch /\ ps ) ) ) $=
 ( w3a wa 3anan32 anandir bitri ) ABCDACEBEABECBEEABCFACBGH $.
 3anidm $p |- ( ( ph /\ ph /\ ph ) <-> ph ) $=
 ( w3a wa df-3an anabs1 anidm 3bitri ) AAABAACZACHAAAADAAEAFG $.
 3an4anass $p |- ( ( ( ph /\ ps /\ ch ) /\ th )
 <-> ( ( ph /\ ps ) /\ ( ch /\ th ) ) ) $=
 ( w3a wa df-3an anbi1i anass bitri ) ABCEZDFABFZCFZDFLCDFFKMDABCGHLCDIJ $.
 3ioran $p |- ( -. ( ph \/ ps \/ ch ) <-> ( -. ph /\ -. ps /\ -. ch ) ) $=
 ( wo wn wa w3o w3a ioran anbi1i df-3or xchnxbir df-3an 3bitr4i ) ABDZEZCEZF
 ZAEZBEZFZQFABCGZESTQHPUAQABIJOCDRUBOCIABCKLSTQMN $.
 3ianor $p |- ( -. ( ph /\ ps /\ ch ) <-> ( -. ph \/ -. ps \/ -. ch ) ) $=
 ( wa wn wo w3a w3o ianor orbi1i df-3an xchnxbir df-3or 3bitr4i ) ABDZEZCEZF
 ZAEZBEZFZQFABCGZESTQHPUAQABIJOCDRUBOCIABCKLSTQMN $.
 3anor $p |- ( ( ph /\ ps /\ ch ) <-> -. ( -. ph \/ -. ps \/ -. ch ) ) $=
 ( wn w3o w3a 3ianor con1bii bicomi ) ADBDCDEZDABCFZKJABCGHI $.
 3oran $p |- ( ( ph \/ ps \/ ch ) <-> -. ( -. ph /\ -. ps /\ -. ch ) ) $=
 ( wn w3a w3o 3ioran con1bii bicomi ) ADBDCDEZDABCFZKJABCGHI $.
 ${
 3impa.1 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 3impa $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( w3a wa df-3an sylbi ) ABCFABGCGDABCHEI $.
 $}
 ${
 3imp.1 $e |- ( ph -> ( ps -> ( ch -> th ) ) ) $.
 3imp $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( imp31 3impa ) ABCDABCDEFG $.
 3imp31 $p |- ( ( ch /\ ps /\ ph ) -> th ) $=
 ( com13 3imp ) CBADABCDEFG $.
 3imp231 $p |- ( ( ps /\ ch /\ ph ) -> th ) $=
 ( com3l 3imp ) BCADABCDEFG $.
 3imp21 $p |- ( ( ps /\ ph /\ ch ) -> th ) $=
 ( com13 3imp231 ) CBADABCDEFG $.
 $}
 ${
 3impb.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 3impb $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( exp32 3imp ) ABCDABCDEFG $.
 $}
 ${
 bi23imp13.1 $e |- ( ph -> ( ps <-> ( ch -> th ) ) ) $.
 bi23imp13 $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( wi biimpd 3imp ) ABCDABCDFEGH $.
 $}
 ${
 3impib.1 $e |- ( ph -> ( ( ps /\ ch ) -> th ) ) $.
 3impib $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( expd 3imp ) ABCDABCDEFG $.
 $}
 ${
 3impia.1 $e |- ( ( ph /\ ps ) -> ( ch -> th ) ) $.
 3impia $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( expimpd 3impib ) ABCDABCDEFG $.
 $}
 ${
 3exp.1 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 3expa $p |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $=
 ( wa w3a df-3an sylbir ) ABFCFABCGDABCHEI $.
 3exp $p |- ( ph -> ( ps -> ( ch -> th ) ) ) $=
 ( 3expa exp31 ) ABCDABCDEFG $.
 3expb $p |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $=
 ( 3exp imp32 ) ABCDABCDEFG $.
 3expia $p |- ( ( ph /\ ps ) -> ( ch -> th ) ) $=
 ( 3expb expr ) ABCDABCDEFG $.
 3expib $p |- ( ph -> ( ( ps /\ ch ) -> th ) ) $=
 ( 3exp impd ) ABCDABCDEFG $.
 3com12 $p |- ( ( ps /\ ph /\ ch ) -> th ) $=
 ( 3exp 3imp21 ) ABCDABCDEFG $.
 3com13 $p |- ( ( ch /\ ps /\ ph ) -> th ) $=
 ( 3exp 3imp31 ) ABCDABCDEFG $.
 3comr $p |- ( ( ch /\ ph /\ ps ) -> th ) $=
 ( 3com12 3com13 ) BACDABCDEFG $.
 3com23 $p |- ( ( ph /\ ch /\ ps ) -> th ) $=
 ( 3comr 3com12 ) CABDABCDEFG $.
 3coml $p |- ( ( ps /\ ch /\ ph ) -> th ) $=
 ( 3com23 3com13 ) ACBDABCDEFG $.
 $}
 ${
 3jca.1 $e |- ( ph -> ps ) $.
 3jca.2 $e |- ( ph -> ch ) $.
 3jca.3 $e |- ( ph -> th ) $.
 3jca $p |- ( ph -> ( ps /\ ch /\ th ) ) $=
 ( wa w3a jca31 df-3an sylibr ) ABCHDHBCDIABCDEFGJBCDKL $.
 $}
 ${
 3jcad.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3jcad.2 $e |- ( ph -> ( ps -> th ) ) $.
 3jcad.3 $e |- ( ph -> ( ps -> ta ) ) $.
 3jcad $p |- ( ph -> ( ps -> ( ch /\ th /\ ta ) ) ) $=
 ( w3a wa imp 3jca ex ) ABCDEIABJCDEABCFKABDGKABEHKLM $.
 $}
 ${
 3adant.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 3adant1 $p |- ( ( th /\ ph /\ ps ) -> ch ) $=
 ( adantll 3impa ) DABCABCDEFG $.
 3adant2 $p |- ( ( ph /\ th /\ ps ) -> ch ) $=
 ( adantlr 3impa ) ADBCABCDEFG $.
 3adant3 $p |- ( ( ph /\ ps /\ th ) -> ch ) $=
 ( adantrr 3impb ) ABDCABCDEFG $.
 $}
 ${
 3ad2ant.1 $e |- ( ph -> ch ) $.
 3ad2ant1 $p |- ( ( ph /\ ps /\ th ) -> ch ) $=
 ( adantr 3adant2 ) ADCBACDEFG $.
 3ad2ant2 $p |- ( ( ps /\ ph /\ th ) -> ch ) $=
 ( adantr 3adant1 ) ADCBACDEFG $.
 3ad2ant3 $p |- ( ( ps /\ th /\ ph ) -> ch ) $=
 ( adantl 3adant1 ) DACBACDEFG $.
 $}
 simp1 $p |- ( ( ph /\ ps /\ ch ) -> ph ) $=
 ( id 3ad2ant1 ) ABACADE $.
 simp2 $p |- ( ( ph /\ ps /\ ch ) -> ps ) $=
 ( id 3ad2ant2 ) BABCBDE $.
 simp3 $p |- ( ( ph /\ ps /\ ch ) -> ch ) $=
 ( id 3ad2ant3 ) CACBCDE $.
 ${
 3simp1i.1 $e |- ( ph /\ ps /\ ch ) $.
 simp1i $p |- ph $=
 ( w3a simp1 ax-mp ) ABCEADABCFG $.
 simp2i $p |- ps $=
 ( w3a simp2 ax-mp ) ABCEBDABCFG $.
 simp3i $p |- ch $=
 ( w3a simp3 ax-mp ) ABCECDABCFG $.
 $}
 ${
 3simp1d.1 $e |- ( ph -> ( ps /\ ch /\ th ) ) $.
 simp1d $p |- ( ph -> ps ) $=
 ( w3a simp1 syl ) ABCDFBEBCDGH $.
 simp2d $p |- ( ph -> ch ) $=
 ( w3a simp2 syl ) ABCDFCEBCDGH $.
 simp3d $p |- ( ph -> th ) $=
 ( w3a simp3 syl ) ABCDFDEBCDGH $.
 $}
 ${
 3simp1bi.1 $e |- ( ph <-> ( ps /\ ch /\ th ) ) $.
 simp1bi $p |- ( ph -> ps ) $=
 ( w3a biimpi simp1d ) ABCDABCDFEGH $.
 simp2bi $p |- ( ph -> ch ) $=
 ( w3a biimpi simp2d ) ABCDABCDFEGH $.
 simp3bi $p |- ( ph -> th ) $=
 ( w3a biimpi simp3d ) ABCDABCDFEGH $.
 $}
 3simpa $p |- ( ( ph /\ ps /\ ch ) -> ( ph /\ ps ) ) $=
 ( wa id 3adant3 ) ABABDZCGEF $.
 3simpb $p |- ( ( ph /\ ps /\ ch ) -> ( ph /\ ch ) ) $=
 ( wa id 3adant2 ) ACACDZBGEF $.
 3simpc $p |- ( ( ph /\ ps /\ ch ) -> ( ps /\ ch ) ) $=
 ( wa id 3adant1 ) BCBCDZAGEF $.
 ${
 3anim123i.1 $e |- ( ph -> ps ) $.
 3anim123i.2 $e |- ( ch -> th ) $.
 3anim123i.3 $e |- ( ta -> et ) $.
 3anim123i $p |- ( ( ph /\ ch /\ ta ) -> ( ps /\ th /\ et ) ) $=
 ( w3a 3ad2ant1 3ad2ant2 3ad2ant3 3jca ) ACEJBDFACBEGKCADEHLEAFCIMN $.
 $}
 ${
 3animi.1 $e |- ( ph -> ps ) $.
 3anim1i $p |- ( ( ph /\ ch /\ th ) -> ( ps /\ ch /\ th ) ) $=
 ( id 3anim123i ) ABCCDDECFDFG $.
 3anim2i $p |- ( ( ch /\ ph /\ th ) -> ( ch /\ ps /\ th ) ) $=
 ( id 3anim123i ) CCABDDCFEDFG $.
 3anim3i $p |- ( ( ch /\ th /\ ph ) -> ( ch /\ th /\ ps ) ) $=
 ( id 3anim123i ) CCDDABCFDFEG $.
 $}
 ${
 bi3.1 $e |- ( ph <-> ps ) $.
 bi3.2 $e |- ( ch <-> th ) $.
 bi3.3 $e |- ( ta <-> et ) $.
 3anbi123i $p |- ( ( ph /\ ch /\ ta ) <-> ( ps /\ th /\ et ) ) $=
 ( wa w3a anbi12i df-3an 3bitr4i ) ACJZEJBDJZFJACEKBDFKOPEFABCDGHLILACEMBD
 FMN $.
 3orbi123i $p |- ( ( ph \/ ch \/ ta ) <-> ( ps \/ th \/ et ) ) $=
 ( wo w3o orbi12i df-3or 3bitr4i ) ACJZEJBDJZFJACEKBDFKOPEFABCDGHLILACEMBD
 FMN $.
 $}
 ${
 3anbi1i.1 $e |- ( ph <-> ps ) $.
 3anbi1i $p |- ( ( ph /\ ch /\ th ) <-> ( ps /\ ch /\ th ) ) $=
 ( biid 3anbi123i ) ABCCDDECFDFG $.
 3anbi2i $p |- ( ( ch /\ ph /\ th ) <-> ( ch /\ ps /\ th ) ) $=
 ( biid 3anbi123i ) CCABDDCFEDFG $.
 3anbi3i $p |- ( ( ch /\ th /\ ph ) <-> ( ch /\ th /\ ps ) ) $=
 ( biid 3anbi123i ) CCDDABCFDFEG $.
 $}
 ${
 syl3an.1 $e |- ( ph -> ps ) $.
 syl3an.2 $e |- ( ch -> th ) $.
 syl3an.3 $e |- ( ta -> et ) $.
 syl3an.4 $e |- ( ( ps /\ th /\ et ) -> ze ) $.
 syl3an $p |- ( ( ph /\ ch /\ ta ) -> ze ) $=
 ( w3a 3anim123i syl ) ACELBDFLGABCDEFHIJMKN $.
 $}
 ${
 syl3an12.1 $e |- ( ph -> ps ) $.
 syl3an12.2 $e |- ( ch -> th ) $.
 syl3an12.s $e |- ( ( ps /\ th /\ ta ) -> et ) $.
 syl3an12 $p |- ( ( ph /\ ch /\ ta ) -> et ) $=
 ( id syl3an ) ABCDEEFGHEJIK $.
 $}
 ${
 syl3anb.1 $e |- ( ph <-> ps ) $.
 syl3anb.2 $e |- ( ch <-> th ) $.
 syl3anb.3 $e |- ( ta <-> et ) $.
 syl3anb.4 $e |- ( ( ps /\ th /\ et ) -> ze ) $.
 syl3anb $p |- ( ( ph /\ ch /\ ta ) -> ze ) $=
 ( w3a 3anbi123i sylbi ) ACELBDFLGABCDEFHIJMKN $.
 $}
 ${
 syl3anbr.1 $e |- ( ps <-> ph ) $.
 syl3anbr.2 $e |- ( th <-> ch ) $.
 syl3anbr.3 $e |- ( et <-> ta ) $.
 syl3anbr.4 $e |- ( ( ps /\ th /\ et ) -> ze ) $.
 syl3anbr $p |- ( ( ph /\ ch /\ ta ) -> ze ) $=
 ( bicomi syl3anb ) ABCDEFGBAHLDCILFEJLKM $.
 $}
 ${
 syl3an1.1 $e |- ( ph -> ps ) $.
 syl3an1.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an1 $p |- ( ( ph /\ ch /\ th ) -> ta ) $=
 ( w3a 3anim1i syl ) ACDHBCDHEABCDFIGJ $.
 $}
 ${
 syl3an2.1 $e |- ( ph -> ch ) $.
 syl3an2.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an2 $p |- ( ( ps /\ ph /\ th ) -> ta ) $=
 ( w3a 3anim2i syl ) BADHBCDHEACBDFIGJ $.
 $}
 ${
 syl3an3.1 $e |- ( ph -> th ) $.
 syl3an3.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an3 $p |- ( ( ps /\ ch /\ ph ) -> ta ) $=
 ( w3a 3anim3i syl ) BCAHBCDHEADBCFIGJ $.
 $}
 ${
 syl3an132.1 $e |- ( ph -> ps ) $.
 syl3an132.2 $e |- ( ( ch /\ th ) -> ta ) $.
 syl3an132.3 $e |- ( ( ps /\ ta ) -> et ) $.
 syl3an132 $p |- ( ( ph /\ ch /\ th ) -> et ) $=
 ( wa syl2an 3impb ) ACDFABEFCDJGHIKL $.
 $}
 ${
 3adantl.1 $e |- ( ( ( ph /\ ps ) /\ ch ) -> th ) $.
 3adantl1 $p |- ( ( ( ta /\ ph /\ ps ) /\ ch ) -> th ) $=
 ( w3a wa 3simpc sylan ) EABGABHCDEABIFJ $.
 3adantl2 $p |- ( ( ( ph /\ ta /\ ps ) /\ ch ) -> th ) $=
 ( w3a wa 3simpb sylan ) AEBGABHCDAEBIFJ $.
 3adantl3 $p |- ( ( ( ph /\ ps /\ ta ) /\ ch ) -> th ) $=
 ( w3a wa 3simpa sylan ) ABEGABHCDABEIFJ $.
 $}
 ${
 3adantr.1 $e |- ( ( ph /\ ( ps /\ ch ) ) -> th ) $.
 3adantr1 $p |- ( ( ph /\ ( ta /\ ps /\ ch ) ) -> th ) $=
 ( w3a wa 3simpc sylan2 ) EBCGABCHDEBCIFJ $.
 3adantr2 $p |- ( ( ph /\ ( ps /\ ta /\ ch ) ) -> th ) $=
 ( w3a wa 3simpb sylan2 ) BECGABCHDBECIFJ $.
 3adantr3 $p |- ( ( ph /\ ( ps /\ ch /\ ta ) ) -> th ) $=
 ( w3a wa 3simpa sylan2 ) BCEGABCHDBCEIFJ $.
 $}
 ${
 ad4ant3.1 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 ad4ant123 $p |- ( ( ( ( ph /\ ps ) /\ ch ) /\ ta ) -> th ) $=
 ( wa 3expa adantr ) ABGCGDEABCDFHI $.
 ad4ant124 $p |- ( ( ( ( ph /\ ps ) /\ ta ) /\ ch ) -> th ) $=
 ( wa 3expa adantlr ) ABGCDEABCDFHI $.
 ad4ant134 $p |- ( ( ( ( ph /\ ta ) /\ ps ) /\ ch ) -> th ) $=
 ( 3expa adantllr ) ABCDEABCDFGH $.
 ad4ant234 $p |- ( ( ( ( ta /\ ph ) /\ ps ) /\ ch ) -> th ) $=
 ( 3expa adantlll ) ABCDEABCDFGH $.
 3adant1l $p |- ( ( ( ta /\ ph ) /\ ps /\ ch ) -> th ) $=
 ( wa simpr syl3an1 ) EAGABCDEAHFI $.
 3adant1r $p |- ( ( ( ph /\ ta ) /\ ps /\ ch ) -> th ) $=
 ( wa simpl syl3an1 ) AEGABCDAEHFI $.
 3adant2l $p |- ( ( ph /\ ( ta /\ ps ) /\ ch ) -> th ) $=
 ( wa simpr syl3an2 ) EBGABCDEBHFI $.
 3adant2r $p |- ( ( ph /\ ( ps /\ ta ) /\ ch ) -> th ) $=
 ( wa simpl syl3an2 ) BEGABCDBEHFI $.
 3adant3l $p |- ( ( ph /\ ps /\ ( ta /\ ch ) ) -> th ) $=
 ( wa simpr syl3an3 ) ECGABCDECHFI $.
 3adant3r $p |- ( ( ph /\ ps /\ ( ch /\ ta ) ) -> th ) $=
 ( wa simpl syl3an3 ) CEGABCDCEHFI $.
 3adant3r1 $p |- ( ( ph /\ ( ta /\ ps /\ ch ) ) -> th ) $=
 ( 3expb 3adantr1 ) ABCDEABCDFGH $.
 3adant3r2 $p |- ( ( ph /\ ( ps /\ ta /\ ch ) ) -> th ) $=
 ( 3expb 3adantr2 ) ABCDEABCDFGH $.
 3adant3r3 $p |- ( ( ph /\ ( ps /\ ch /\ ta ) ) -> th ) $=
 ( 3expb 3adantr3 ) ABCDEABCDFGH $.
 $}
 ${
 3ad2antl.1 $e |- ( ( ph /\ ch ) -> th ) $.
 3ad2antl1 $p |- ( ( ( ph /\ ps /\ ta ) /\ ch ) -> th ) $=
 ( adantlr 3adantl2 ) AECDBACDEFGH $.
 3ad2antl2 $p |- ( ( ( ps /\ ph /\ ta ) /\ ch ) -> th ) $=
 ( adantlr 3adantl1 ) AECDBACDEFGH $.
 3ad2antl3 $p |- ( ( ( ps /\ ta /\ ph ) /\ ch ) -> th ) $=
 ( adantll 3adantl1 ) EACDBACDEFGH $.
 3ad2antr1 $p |- ( ( ph /\ ( ch /\ ps /\ ta ) ) -> th ) $=
 ( adantrr 3adantr3 ) ACBDEACDBFGH $.
 3ad2antr2 $p |- ( ( ph /\ ( ps /\ ch /\ ta ) ) -> th ) $=
 ( adantrl 3adantr3 ) ABCDEACDBFGH $.
 3ad2antr3 $p |- ( ( ph /\ ( ps /\ ta /\ ch ) ) -> th ) $=
 ( adantrl 3adantr1 ) AECDBACDEFGH $.
 $}
 simpl1 $p |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ph ) $=
 ( simpl 3ad2antl1 ) ABDACADEF $.
 simpl2 $p |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ps ) $=
 ( simpl 3ad2antl2 ) BADBCBDEF $.
 simpl3 $p |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ch ) $=
 ( simpl 3ad2antl3 ) CADCBCDEF $.
 simpr1 $p |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ps ) $=
 ( simpr 3ad2antr1 ) ACBBDABEF $.
 simpr2 $p |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ch ) $=
 ( simpr 3ad2antr2 ) ABCCDACEF $.
 simpr3 $p |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> th ) $=
 ( simpr 3ad2antr3 ) ABDDCADEF $.
 simp1l $p |- ( ( ( ph /\ ps ) /\ ch /\ th ) -> ph ) $=
 ( wa simpl 3ad2ant1 ) ABECADABFG $.
 simp1r $p |- ( ( ( ph /\ ps ) /\ ch /\ th ) -> ps ) $=
 ( wa simpr 3ad2ant1 ) ABECBDABFG $.
 simp2l $p |- ( ( ph /\ ( ps /\ ch ) /\ th ) -> ps ) $=
 ( wa simpl 3ad2ant2 ) BCEABDBCFG $.
 simp2r $p |- ( ( ph /\ ( ps /\ ch ) /\ th ) -> ch ) $=
 ( wa simpr 3ad2ant2 ) BCEACDBCFG $.
 simp3l $p |- ( ( ph /\ ps /\ ( ch /\ th ) ) -> ch ) $=
 ( wa simpl 3ad2ant3 ) CDEACBCDFG $.
 simp3r $p |- ( ( ph /\ ps /\ ( ch /\ th ) ) -> th ) $=
 ( wa simpr 3ad2ant3 ) CDEADBCDFG $.
 simp11 $p |- ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) -> ph ) $=
 ( w3a simp1 3ad2ant1 ) ABCFDAEABCGH $.
 simp12 $p |- ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) -> ps ) $=
 ( w3a simp2 3ad2ant1 ) ABCFDBEABCGH $.
 simp13 $p |- ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) -> ch ) $=
 ( w3a simp3 3ad2ant1 ) ABCFDCEABCGH $.
 simp21 $p |- ( ( ph /\ ( ps /\ ch /\ th ) /\ ta ) -> ps ) $=
 ( w3a simp1 3ad2ant2 ) BCDFABEBCDGH $.
 simp22 $p |- ( ( ph /\ ( ps /\ ch /\ th ) /\ ta ) -> ch ) $=
 ( w3a simp2 3ad2ant2 ) BCDFACEBCDGH $.
 simp23 $p |- ( ( ph /\ ( ps /\ ch /\ th ) /\ ta ) -> th ) $=
 ( w3a simp3 3ad2ant2 ) BCDFADEBCDGH $.
 simp31 $p |- ( ( ph /\ ps /\ ( ch /\ th /\ ta ) ) -> ch ) $=
 ( w3a simp1 3ad2ant3 ) CDEFACBCDEGH $.
 simp32 $p |- ( ( ph /\ ps /\ ( ch /\ th /\ ta ) ) -> th ) $=
 ( w3a simp2 3ad2ant3 ) CDEFADBCDEGH $.
 simp33 $p |- ( ( ph /\ ps /\ ( ch /\ th /\ ta ) ) -> ta ) $=
 ( w3a simp3 3ad2ant3 ) CDEFAEBCDEGH $.
 simpll1 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th ) /\ ta ) -> ph ) $=
 ( w3a simp1 ad2antrr ) ABCFADEABCGH $.
 simpll2 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th ) /\ ta ) -> ps ) $=
 ( w3a simp2 ad2antrr ) ABCFBDEABCGH $.
 simpll3 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th ) /\ ta ) -> ch ) $=
 ( w3a simp3 ad2antrr ) ABCFCDEABCGH $.
 simplr1 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) ) /\ ta ) -> ph ) $=
 ( w3a simp1 ad2antlr ) ABCFADEABCGH $.
 simplr2 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) ) /\ ta ) -> ps ) $=
 ( w3a simp2 ad2antlr ) ABCFBDEABCGH $.
 simplr3 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) ) /\ ta ) -> ch ) $=
 ( w3a simp3 ad2antlr ) ABCFCDEABCGH $.
 simprl1 $p |- ( ( ta /\ ( ( ph /\ ps /\ ch ) /\ th ) ) -> ph ) $=
 ( w3a simp1 ad2antrl ) ABCFAEDABCGH $.
 simprl2 $p |- ( ( ta /\ ( ( ph /\ ps /\ ch ) /\ th ) ) -> ps ) $=
 ( w3a simp2 ad2antrl ) ABCFBEDABCGH $.
 simprl3 $p |- ( ( ta /\ ( ( ph /\ ps /\ ch ) /\ th ) ) -> ch ) $=
 ( w3a simp3 ad2antrl ) ABCFCEDABCGH $.
 simprr1 $p |- ( ( ta /\ ( th /\ ( ph /\ ps /\ ch ) ) ) -> ph ) $=
 ( w3a simp1 ad2antll ) ABCFAEDABCGH $.
 simprr2 $p |- ( ( ta /\ ( th /\ ( ph /\ ps /\ ch ) ) ) -> ps ) $=
 ( w3a simp2 ad2antll ) ABCFBEDABCGH $.
 simprr3 $p |- ( ( ta /\ ( th /\ ( ph /\ ps /\ ch ) ) ) -> ch ) $=
 ( w3a simp3 ad2antll ) ABCFCEDABCGH $.
 simpl1l $p |- ( ( ( ( ph /\ ps ) /\ ch /\ th ) /\ ta ) -> ph ) $=
 ( wa simpll 3ad2antl1 ) ABFCEADABEGH $.
 simpl1r $p |- ( ( ( ( ph /\ ps ) /\ ch /\ th ) /\ ta ) -> ps ) $=
 ( wa simplr 3ad2antl1 ) ABFCEBDABEGH $.
 simpl2l $p |- ( ( ( ch /\ ( ph /\ ps ) /\ th ) /\ ta ) -> ph ) $=
 ( wa simpll 3ad2antl2 ) ABFCEADABEGH $.
 simpl2r $p |- ( ( ( ch /\ ( ph /\ ps ) /\ th ) /\ ta ) -> ps ) $=
 ( wa simplr 3ad2antl2 ) ABFCEBDABEGH $.
 simpl3l $p |- ( ( ( ch /\ th /\ ( ph /\ ps ) ) /\ ta ) -> ph ) $=
 ( wa simpll 3ad2antl3 ) ABFCEADABEGH $.
 simpl3r $p |- ( ( ( ch /\ th /\ ( ph /\ ps ) ) /\ ta ) -> ps ) $=
 ( wa simplr 3ad2antl3 ) ABFCEBDABEGH $.
 simpr1l $p |- ( ( ta /\ ( ( ph /\ ps ) /\ ch /\ th ) ) -> ph ) $=
 ( wa simprl 3ad2antr1 ) ECABFADEABGH $.
 simpr1r $p |- ( ( ta /\ ( ( ph /\ ps ) /\ ch /\ th ) ) -> ps ) $=
 ( wa simprr 3ad2antr1 ) ECABFBDEABGH $.
 simpr2l $p |- ( ( ta /\ ( ch /\ ( ph /\ ps ) /\ th ) ) -> ph ) $=
 ( wa simprl 3ad2antr2 ) ECABFADEABGH $.
 simpr2r $p |- ( ( ta /\ ( ch /\ ( ph /\ ps ) /\ th ) ) -> ps ) $=
 ( wa simprr 3ad2antr2 ) ECABFBDEABGH $.
 simpr3l $p |- ( ( ta /\ ( ch /\ th /\ ( ph /\ ps ) ) ) -> ph ) $=
 ( wa simprl 3ad2antr3 ) ECABFADEABGH $.
 simpr3r $p |- ( ( ta /\ ( ch /\ th /\ ( ph /\ ps ) ) ) -> ps ) $=
 ( wa simprr 3ad2antr3 ) ECABFBDEABGH $.
 simp1ll $p |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th /\ ta ) -> ph ) $=
 ( wa simpll 3ad2ant1 ) ABFCFDAEABCGH $.
 simp1lr $p |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th /\ ta ) -> ps ) $=
 ( wa simplr 3ad2ant1 ) ABFCFDBEABCGH $.
 simp1rl $p |- ( ( ( ch /\ ( ph /\ ps ) ) /\ th /\ ta ) -> ph ) $=
 ( wa simprl 3ad2ant1 ) CABFFDAECABGH $.
 simp1rr $p |- ( ( ( ch /\ ( ph /\ ps ) ) /\ th /\ ta ) -> ps ) $=
 ( wa simprr 3ad2ant1 ) CABFFDBECABGH $.
 simp2ll $p |- ( ( th /\ ( ( ph /\ ps ) /\ ch ) /\ ta ) -> ph ) $=
 ( wa simpll 3ad2ant2 ) ABFCFDAEABCGH $.
 simp2lr $p |- ( ( th /\ ( ( ph /\ ps ) /\ ch ) /\ ta ) -> ps ) $=
 ( wa simplr 3ad2ant2 ) ABFCFDBEABCGH $.
 simp2rl $p |- ( ( th /\ ( ch /\ ( ph /\ ps ) ) /\ ta ) -> ph ) $=
 ( wa simprl 3ad2ant2 ) CABFFDAECABGH $.
 simp2rr $p |- ( ( th /\ ( ch /\ ( ph /\ ps ) ) /\ ta ) -> ps ) $=
 ( wa simprr 3ad2ant2 ) CABFFDBECABGH $.
 simp3ll $p |- ( ( th /\ ta /\ ( ( ph /\ ps ) /\ ch ) ) -> ph ) $=
 ( wa simpll 3ad2ant3 ) ABFCFDAEABCGH $.
 simp3lr $p |- ( ( th /\ ta /\ ( ( ph /\ ps ) /\ ch ) ) -> ps ) $=
 ( wa simplr 3ad2ant3 ) ABFCFDBEABCGH $.
 simp3rl $p |- ( ( th /\ ta /\ ( ch /\ ( ph /\ ps ) ) ) -> ph ) $=
 ( wa simprl 3ad2ant3 ) CABFFDAECABGH $.
 simp3rr $p |- ( ( th /\ ta /\ ( ch /\ ( ph /\ ps ) ) ) -> ps ) $=
 ( wa simprr 3ad2ant3 ) CABFFDBECABGH $.
 simpl11 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ et ) -> ph ) $=
 ( w3a simpl1 3ad2antl1 ) ABCGDFAEABCFHI $.
 simpl12 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ et ) -> ps ) $=
 ( w3a simpl2 3ad2antl1 ) ABCGDFBEABCFHI $.
 simpl13 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ et ) -> ch ) $=
 ( w3a simpl3 3ad2antl1 ) ABCGDFCEABCFHI $.
 simpl21 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ et ) -> ph ) $=
 ( w3a simpl1 3ad2antl2 ) ABCGDFAEABCFHI $.
 simpl22 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ et ) -> ps ) $=
 ( w3a simpl2 3ad2antl2 ) ABCGDFBEABCFHI $.
 simpl23 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ et ) -> ch ) $=
 ( w3a simpl3 3ad2antl2 ) ABCGDFCEABCFHI $.
 simpl31 $p |- ( ( ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ et ) -> ph ) $=
 ( w3a simpl1 3ad2antl3 ) ABCGDFAEABCFHI $.
 simpl32 $p |- ( ( ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ et ) -> ps ) $=
 ( w3a simpl2 3ad2antl3 ) ABCGDFBEABCFHI $.
 simpl33 $p |- ( ( ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ et ) -> ch ) $=
 ( w3a simpl3 3ad2antl3 ) ABCGDFCEABCFHI $.
 simpr11 $p |- ( ( et /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) ) -> ph ) $=
 ( w3a simpr1 3ad2antr1 ) FDABCGAEFABCHI $.
 simpr12 $p |- ( ( et /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) ) -> ps ) $=
 ( w3a simpr2 3ad2antr1 ) FDABCGBEFABCHI $.
 simpr13 $p |- ( ( et /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) ) -> ch ) $=
 ( w3a simpr3 3ad2antr1 ) FDABCGCEFABCHI $.
 simpr21 $p |- ( ( et /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) ) -> ph ) $=
 ( w3a simpr1 3ad2antr2 ) FDABCGAEFABCHI $.
 simpr22 $p |- ( ( et /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) ) -> ps ) $=
 ( w3a simpr2 3ad2antr2 ) FDABCGBEFABCHI $.
 simpr23 $p |- ( ( et /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) ) -> ch ) $=
 ( w3a simpr3 3ad2antr2 ) FDABCGCEFABCHI $.
 simpr31 $p |- ( ( et /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) ) -> ph ) $=
 ( w3a simpr1 3ad2antr3 ) FDABCGAEFABCHI $.
 simpr32 $p |- ( ( et /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) ) -> ps ) $=
 ( w3a simpr2 3ad2antr3 ) FDABCGBEFABCHI $.
 simpr33 $p |- ( ( et /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) ) -> ch ) $=
 ( w3a simpr3 3ad2antr3 ) FDABCGCEFABCHI $.
 simp1l1 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th ) /\ ta /\ et ) -> ph ) $=
 ( w3a wa simpl1 3ad2ant1 ) ABCGDHEAFABCDIJ $.
 simp1l2 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th ) /\ ta /\ et ) -> ps ) $=
 ( w3a wa simpl2 3ad2ant1 ) ABCGDHEBFABCDIJ $.
 simp1l3 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th ) /\ ta /\ et ) -> ch ) $=
 ( w3a wa simpl3 3ad2ant1 ) ABCGDHECFABCDIJ $.
 simp1r1 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) ) /\ ta /\ et ) -> ph ) $=
 ( w3a wa simpr1 3ad2ant1 ) DABCGHEAFDABCIJ $.
 simp1r2 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) ) /\ ta /\ et ) -> ps ) $=
 ( w3a wa simpr2 3ad2ant1 ) DABCGHEBFDABCIJ $.
 simp1r3 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) ) /\ ta /\ et ) -> ch ) $=
 ( w3a wa simpr3 3ad2ant1 ) DABCGHECFDABCIJ $.
 simp2l1 $p |- ( ( ta /\ ( ( ph /\ ps /\ ch ) /\ th ) /\ et ) -> ph ) $=
 ( w3a wa simpl1 3ad2ant2 ) ABCGDHEAFABCDIJ $.
 simp2l2 $p |- ( ( ta /\ ( ( ph /\ ps /\ ch ) /\ th ) /\ et ) -> ps ) $=
 ( w3a wa simpl2 3ad2ant2 ) ABCGDHEBFABCDIJ $.
 simp2l3 $p |- ( ( ta /\ ( ( ph /\ ps /\ ch ) /\ th ) /\ et ) -> ch ) $=
 ( w3a wa simpl3 3ad2ant2 ) ABCGDHECFABCDIJ $.
 simp2r1 $p |- ( ( ta /\ ( th /\ ( ph /\ ps /\ ch ) ) /\ et ) -> ph ) $=
 ( w3a wa simpr1 3ad2ant2 ) DABCGHEAFDABCIJ $.
 simp2r2 $p |- ( ( ta /\ ( th /\ ( ph /\ ps /\ ch ) ) /\ et ) -> ps ) $=
 ( w3a wa simpr2 3ad2ant2 ) DABCGHEBFDABCIJ $.
 simp2r3 $p |- ( ( ta /\ ( th /\ ( ph /\ ps /\ ch ) ) /\ et ) -> ch ) $=
 ( w3a wa simpr3 3ad2ant2 ) DABCGHECFDABCIJ $.
 simp3l1 $p |- ( ( ta /\ et /\ ( ( ph /\ ps /\ ch ) /\ th ) ) -> ph ) $=
 ( w3a wa simpl1 3ad2ant3 ) ABCGDHEAFABCDIJ $.
 simp3l2 $p |- ( ( ta /\ et /\ ( ( ph /\ ps /\ ch ) /\ th ) ) -> ps ) $=
 ( w3a wa simpl2 3ad2ant3 ) ABCGDHEBFABCDIJ $.
 simp3l3 $p |- ( ( ta /\ et /\ ( ( ph /\ ps /\ ch ) /\ th ) ) -> ch ) $=
 ( w3a wa simpl3 3ad2ant3 ) ABCGDHECFABCDIJ $.
 simp3r1 $p |- ( ( ta /\ et /\ ( th /\ ( ph /\ ps /\ ch ) ) ) -> ph ) $=
 ( w3a wa simpr1 3ad2ant3 ) DABCGHEAFDABCIJ $.
 simp3r2 $p |- ( ( ta /\ et /\ ( th /\ ( ph /\ ps /\ ch ) ) ) -> ps ) $=
 ( w3a wa simpr2 3ad2ant3 ) DABCGHEBFDABCIJ $.
 simp3r3 $p |- ( ( ta /\ et /\ ( th /\ ( ph /\ ps /\ ch ) ) ) -> ch ) $=
 ( w3a wa simpr3 3ad2ant3 ) DABCGHECFDABCIJ $.
 simp11l $p |- ( ( ( ( ph /\ ps ) /\ ch /\ th ) /\ ta /\ et ) -> ph ) $=
 ( wa w3a simp1l 3ad2ant1 ) ABGCDHEAFABCDIJ $.
 simp11r $p |- ( ( ( ( ph /\ ps ) /\ ch /\ th ) /\ ta /\ et ) -> ps ) $=
 ( wa w3a simp1r 3ad2ant1 ) ABGCDHEBFABCDIJ $.
 simp12l $p |- ( ( ( ch /\ ( ph /\ ps ) /\ th ) /\ ta /\ et ) -> ph ) $=
 ( wa w3a simp2l 3ad2ant1 ) CABGDHEAFCABDIJ $.
 simp12r $p |- ( ( ( ch /\ ( ph /\ ps ) /\ th ) /\ ta /\ et ) -> ps ) $=
 ( wa w3a simp2r 3ad2ant1 ) CABGDHEBFCABDIJ $.
 simp13l $p |- ( ( ( ch /\ th /\ ( ph /\ ps ) ) /\ ta /\ et ) -> ph ) $=
 ( wa w3a simp3l 3ad2ant1 ) CDABGHEAFCDABIJ $.
 simp13r $p |- ( ( ( ch /\ th /\ ( ph /\ ps ) ) /\ ta /\ et ) -> ps ) $=
 ( wa w3a simp3r 3ad2ant1 ) CDABGHEBFCDABIJ $.
 simp21l $p |- ( ( ta /\ ( ( ph /\ ps ) /\ ch /\ th ) /\ et ) -> ph ) $=
 ( wa w3a simp1l 3ad2ant2 ) ABGCDHEAFABCDIJ $.
 simp21r $p |- ( ( ta /\ ( ( ph /\ ps ) /\ ch /\ th ) /\ et ) -> ps ) $=
 ( wa w3a simp1r 3ad2ant2 ) ABGCDHEBFABCDIJ $.
 simp22l $p |- ( ( ta /\ ( ch /\ ( ph /\ ps ) /\ th ) /\ et ) -> ph ) $=
 ( wa w3a simp2l 3ad2ant2 ) CABGDHEAFCABDIJ $.
 simp22r $p |- ( ( ta /\ ( ch /\ ( ph /\ ps ) /\ th ) /\ et ) -> ps ) $=
 ( wa w3a simp2r 3ad2ant2 ) CABGDHEBFCABDIJ $.
 simp23l $p |- ( ( ta /\ ( ch /\ th /\ ( ph /\ ps ) ) /\ et ) -> ph ) $=
 ( wa w3a simp3l 3ad2ant2 ) CDABGHEAFCDABIJ $.
 simp23r $p |- ( ( ta /\ ( ch /\ th /\ ( ph /\ ps ) ) /\ et ) -> ps ) $=
 ( wa w3a simp3r 3ad2ant2 ) CDABGHEBFCDABIJ $.
 simp31l $p |- ( ( ta /\ et /\ ( ( ph /\ ps ) /\ ch /\ th ) ) -> ph ) $=
 ( wa w3a simp1l 3ad2ant3 ) ABGCDHEAFABCDIJ $.
 simp31r $p |- ( ( ta /\ et /\ ( ( ph /\ ps ) /\ ch /\ th ) ) -> ps ) $=
 ( wa w3a simp1r 3ad2ant3 ) ABGCDHEBFABCDIJ $.
 simp32l $p |- ( ( ta /\ et /\ ( ch /\ ( ph /\ ps ) /\ th ) ) -> ph ) $=
 ( wa w3a simp2l 3ad2ant3 ) CABGDHEAFCABDIJ $.
 simp32r $p |- ( ( ta /\ et /\ ( ch /\ ( ph /\ ps ) /\ th ) ) -> ps ) $=
 ( wa w3a simp2r 3ad2ant3 ) CABGDHEBFCABDIJ $.
 simp33l $p |- ( ( ta /\ et /\ ( ch /\ th /\ ( ph /\ ps ) ) ) -> ph ) $=
 ( wa w3a simp3l 3ad2ant3 ) CDABGHEAFCDABIJ $.
 simp33r $p |- ( ( ta /\ et /\ ( ch /\ th /\ ( ph /\ ps ) ) ) -> ps ) $=
 ( wa w3a simp3r 3ad2ant3 ) CDABGHEBFCDABIJ $.
 simp111 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ et /\ ze ) -> ph ) $=
 ( w3a simp11 3ad2ant1 ) ABCHDEHFAGABCDEIJ $.
 simp112 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ et /\ ze ) -> ps ) $=
 ( w3a simp12 3ad2ant1 ) ABCHDEHFBGABCDEIJ $.
 simp113 $p |- ( ( ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ et /\ ze ) -> ch ) $=
 ( w3a simp13 3ad2ant1 ) ABCHDEHFCGABCDEIJ $.
 simp121 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ et /\ ze ) -> ph ) $=
 ( w3a simp21 3ad2ant1 ) DABCHEHFAGDABCEIJ $.
 simp122 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ et /\ ze ) -> ps ) $=
 ( w3a simp22 3ad2ant1 ) DABCHEHFBGDABCEIJ $.
 simp123 $p |- ( ( ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ et /\ ze ) -> ch ) $=
 ( w3a simp23 3ad2ant1 ) DABCHEHFCGDABCEIJ $.
 simp131 $p |- ( ( ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ et /\ ze ) -> ph ) $=
 ( w3a simp31 3ad2ant1 ) DEABCHHFAGDEABCIJ $.
 simp132 $p |- ( ( ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ et /\ ze ) -> ps ) $=
 ( w3a simp32 3ad2ant1 ) DEABCHHFBGDEABCIJ $.
 simp133 $p |- ( ( ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ et /\ ze ) -> ch ) $=
 ( w3a simp33 3ad2ant1 ) DEABCHHFCGDEABCIJ $.
 simp211 $p |- ( ( et /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ ze ) -> ph ) $=
 ( w3a simp11 3ad2ant2 ) ABCHDEHFAGABCDEIJ $.
 simp212 $p |- ( ( et /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ ze ) -> ps ) $=
 ( w3a simp12 3ad2ant2 ) ABCHDEHFBGABCDEIJ $.
 simp213 $p |- ( ( et /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) /\ ze ) -> ch ) $=
 ( w3a simp13 3ad2ant2 ) ABCHDEHFCGABCDEIJ $.
 simp221 $p |- ( ( et /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ ze ) -> ph ) $=
 ( w3a simp21 3ad2ant2 ) DABCHEHFAGDABCEIJ $.
 simp222 $p |- ( ( et /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ ze ) -> ps ) $=
 ( w3a simp22 3ad2ant2 ) DABCHEHFBGDABCEIJ $.
 simp223 $p |- ( ( et /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) /\ ze ) -> ch ) $=
 ( w3a simp23 3ad2ant2 ) DABCHEHFCGDABCEIJ $.
 simp231 $p |- ( ( et /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ ze ) -> ph ) $=
 ( w3a simp31 3ad2ant2 ) DEABCHHFAGDEABCIJ $.
 simp232 $p |- ( ( et /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ ze ) -> ps ) $=
 ( w3a simp32 3ad2ant2 ) DEABCHHFBGDEABCIJ $.
 simp233 $p |- ( ( et /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) /\ ze ) -> ch ) $=
 ( w3a simp33 3ad2ant2 ) DEABCHHFCGDEABCIJ $.
 simp311 $p |- ( ( et /\ ze /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) ) -> ph ) $=
 ( w3a simp11 3ad2ant3 ) ABCHDEHFAGABCDEIJ $.
 simp312 $p |- ( ( et /\ ze /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) ) -> ps ) $=
 ( w3a simp12 3ad2ant3 ) ABCHDEHFBGABCDEIJ $.
 simp313 $p |- ( ( et /\ ze /\ ( ( ph /\ ps /\ ch ) /\ th /\ ta ) ) -> ch ) $=
 ( w3a simp13 3ad2ant3 ) ABCHDEHFCGABCDEIJ $.
 simp321 $p |- ( ( et /\ ze /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) ) -> ph ) $=
 ( w3a simp21 3ad2ant3 ) DABCHEHFAGDABCEIJ $.
 simp322 $p |- ( ( et /\ ze /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) ) -> ps ) $=
 ( w3a simp22 3ad2ant3 ) DABCHEHFBGDABCEIJ $.
 simp323 $p |- ( ( et /\ ze /\ ( th /\ ( ph /\ ps /\ ch ) /\ ta ) ) -> ch ) $=
 ( w3a simp23 3ad2ant3 ) DABCHEHFCGDABCEIJ $.
 simp331 $p |- ( ( et /\ ze /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) ) -> ph ) $=
 ( w3a simp31 3ad2ant3 ) DEABCHHFAGDEABCIJ $.
 simp332 $p |- ( ( et /\ ze /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) ) -> ps ) $=
 ( w3a simp32 3ad2ant3 ) DEABCHHFBGDEABCIJ $.
 simp333 $p |- ( ( et /\ ze /\ ( th /\ ta /\ ( ph /\ ps /\ ch ) ) ) -> ch ) $=
 ( w3a simp33 3ad2ant3 ) DEABCHHFCGDEABCIJ $.
 ${
 3anibar.1 $e |- ( ( ph /\ ps /\ ch ) -> ( th <-> ( ch /\ ta ) ) ) $.
 3anibar $p |- ( ( ph /\ ps /\ ch ) -> ( th <-> ta ) ) $=
 ( w3a simp3 mpbirand ) ABCGDCEABCHFI $.
 $}
 3mix1 $p |- ( ph -> ( ph \/ ps \/ ch ) ) $=
 ( wo w3o orc 3orass sylibr ) AABCDZDABCEAIFABCGH $.
 3mix2 $p |- ( ph -> ( ps \/ ph \/ ch ) ) $=
 ( w3o 3mix1 3orrot sylibr ) AACBDBACDACBEBACFG $.
 3mix3 $p |- ( ph -> ( ps \/ ch \/ ph ) ) $=
 ( w3o 3mix1 3orrot sylib ) AABCDBCADABCEABCFG $.
 ${
 3mixi.1 $e |- ph $.
 3mix1i $p |- ( ph \/ ps \/ ch ) $=
 ( w3o 3mix1 ax-mp ) AABCEDABCFG $.
 3mix2i $p |- ( ps \/ ph \/ ch ) $=
 ( w3o 3mix2 ax-mp ) ABACEDABCFG $.
 3mix3i $p |- ( ps \/ ch \/ ph ) $=
 ( w3o 3mix3 ax-mp ) ABCAEDABCFG $.
 $}
 ${
 3mixd.1 $e |- ( ph -> ps ) $.
 3mix1d $p |- ( ph -> ( ps \/ ch \/ th ) ) $=
 ( w3o 3mix1 syl ) ABBCDFEBCDGH $.
 3mix2d $p |- ( ph -> ( ch \/ ps \/ th ) ) $=
 ( w3o 3mix2 syl ) ABCBDFEBCDGH $.
 3mix3d $p |- ( ph -> ( ch \/ th \/ ps ) ) $=
 ( w3o 3mix3 syl ) ABCDBFEBCDGH $.
 $}
 ${
 3pm3.2i.1 $e |- ph $.
 3pm3.2i.2 $e |- ps $.
 3pm3.2i.3 $e |- ch $.
 3pm3.2i $p |- ( ph /\ ps /\ ch ) $=
 ( w3a wa pm3.2i df-3an mpbir2an ) ABCGABHCABDEIFABCJK $.
 $}
 pm3.2an3 $p |- ( ph -> ( ps -> ( ch -> ( ph /\ ps /\ ch ) ) ) ) $=
 ( w3a id 3exp ) ABCABCDZGEF $.
 ${
 mpbir3an.1 $e |- ps $.
 mpbir3an.2 $e |- ch $.
 mpbir3an.3 $e |- th $.
 mpbir3an.4 $e |- ( ph <-> ( ps /\ ch /\ th ) ) $.
 mpbir3an $p |- ph $=
 ( w3a 3pm3.2i mpbir ) ABCDIBCDEFGJHK $.
 $}
 ${
 mpbir3and.1 $e |- ( ph -> ch ) $.
 mpbir3and.2 $e |- ( ph -> th ) $.
 mpbir3and.3 $e |- ( ph -> ta ) $.
 mpbir3and.4 $e |- ( ph -> ( ps <-> ( ch /\ th /\ ta ) ) ) $.
 mpbir3and $p |- ( ph -> ps ) $=
 ( w3a 3jca mpbird ) ABCDEJACDEFGHKIL $.
 $}
 ${
 syl3anbrc.1 $e |- ( ph -> ps ) $.
 syl3anbrc.2 $e |- ( ph -> ch ) $.
 syl3anbrc.3 $e |- ( ph -> th ) $.
 syl3anbrc.4 $e |- ( ta <-> ( ps /\ ch /\ th ) ) $.
 syl3anbrc $p |- ( ph -> ta ) $=
 ( w3a 3jca sylibr ) ABCDJEABCDFGHKIL $.
 $}
 ${
 syl21anbrc.1 $e |- ( ph -> ps ) $.
 syl21anbrc.2 $e |- ( ph -> ch ) $.
 syl21anbrc.3 $e |- ( ph -> th ) $.
 syl21anbrc.4 $e |- ( ta <-> ( ( ps /\ ch ) /\ th ) ) $.
 syl21anbrc $p |- ( ph -> ta ) $=
 ( wa jca31 sylibr ) ABCJDJEABCDFGHKIL $.
 $}
 ${
 3imp3i2an.1 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 3imp3i2an.2 $e |- ( ( ph /\ ch ) -> ta ) $.
 3imp3i2an.3 $e |- ( ( th /\ ta ) -> et ) $.
 3imp3i2an $p |- ( ( ph /\ ps /\ ch ) -> et ) $=
 ( w3a 3adant2 syl2anc ) ABCJDEFGACEBHKIL $.
 $}
 ${
 ex3.1 $e |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $.
 ex3 $p |- ( ( ph /\ ps /\ ch ) -> ( th -> ta ) ) $=
 ( wi wa ex 3impa ) ABCDEGABHCHDEFIJ $.
 $}
 ${
 3imp1.1 $e |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $.
 3imp1 $p |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ta ) $=
 ( w3a wi 3imp imp ) ABCGDEABCDEHFIJ $.
 3impd $p |- ( ph -> ( ( ps /\ ch /\ th ) -> ta ) ) $=
 ( w3a wi com4l 3imp com12 ) BCDGAEBCDAEHABCDEFIJK $.
 3imp2 $p |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $=
 ( w3a 3impd imp ) ABCDGEABCDEFHI $.
 $}
 ${
 3impdi.1 $e |- ( ( ( ph /\ ps ) /\ ( ph /\ ch ) ) -> th ) $.
 3impdi $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( anandis 3impb ) ABCDABCDEFG $.
 $}
 ${
 3impdir.1 $e |- ( ( ( ph /\ ps ) /\ ( ch /\ ps ) ) -> th ) $.
 3impdir $p |- ( ( ph /\ ch /\ ps ) -> th ) $=
 ( anandirs 3impa ) ACBDACBDEFG $.
 $}
 ${
 3exp1.1 $e |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ta ) $.
 3exp1 $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi w3a ex 3exp ) ABCDEGABCHDEFIJ $.
 $}
 ${
 3expd.1 $e |- ( ph -> ( ( ps /\ ch /\ th ) -> ta ) ) $.
 3expd $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( wi w3a com12 3exp com4r ) BCDAEBCDAEGABCDHEFIJK $.
 $}
 ${
 3exp2.1 $e |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $.
 3exp2 $p |- ( ph -> ( ps -> ( ch -> ( th -> ta ) ) ) ) $=
 ( w3a ex 3expd ) ABCDEABCDGEFHI $.
 $}
 ${
 exp5o.1 $e |- ( ( ph /\ ps /\ ch ) -> ( ( th /\ ta ) -> et ) ) $.
 exp5o $p |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $=
 ( wi w3a expd 3exp ) ABCDEFHHABCIDEFGJK $.
 $}
 ${
 exp516.1 $e |- ( ( ( ph /\ ( ps /\ ch /\ th ) ) /\ ta ) -> et ) $.
 exp516 $p |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $=
 ( wi w3a exp31 3expd ) ABCDEFHABCDIEFGJK $.
 $}
 ${
 exp520.1 $e |- ( ( ( ph /\ ps /\ ch ) /\ ( th /\ ta ) ) -> et ) $.
 exp520 $p |- ( ph -> ( ps -> ( ch -> ( th -> ( ta -> et ) ) ) ) ) $=
 ( w3a wa ex exp5o ) ABCDEFABCHDEIFGJK $.
 $}
 3impexp $p |- ( ( ( ph /\ ps /\ ch ) -> th ) <->
 ( ph -> ( ps -> ( ch -> th ) ) ) ) $=
 ( w3a wi id 3expd 3impd impbii ) ABCEDFZABCDFFFZKABCDKGHLABCDLGIJ $.
 ${
 3an1rs.1 $e |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ta ) $.
 3an1rs $p |- ( ( ( ph /\ ps /\ th ) /\ ch ) -> ta ) $=
 ( 3exp1 com34 3imp1 ) ABDCEABCDEABCDEFGHI $.
 $}
 13an22anass $p |- ( ( ph /\ ( ps /\ ch /\ th ) )
 <-> ( ( ph /\ ps ) /\ ( ch /\ th ) ) ) $=
 ( w3a wa 3anass bianass ) BCDEBCDFABCDGH $.
 $( (New usage is discouraged.) $) 
 13an22anassOLD $p |- ( ( ph /\ ( ps /\ ch /\ th ) )
 <-> ( ( ph /\ ps ) /\ ( ch /\ th ) ) ) $=
 ( wa w3a an2anr an4 bitri an43 3bitr2ri 3an4anass ancom ) ABECDEEZBCEDAEEZB
 CDFZAEAPEOCBEADEEZACEDBEEZNBCDAGRCAEBDEEQACDBGCABDHIACDBJKBCDALPAMK $.
 ${
 3anasss.1 $e |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $.
 3anasss $p |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $=
 ( w3a wa 13an22anass anasss sylbi ) ABCDGHABHZCDHHEABCDILCDEFJK $.
 $}
 ${
 3anassrs.1 $e |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $.
 3anassrs $p |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $=
 ( 3exp2 imp41 ) ABCDEABCDEFGH $.
 $}
 4anpull2 $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) )
 <-> ( ( ph /\ ch /\ th ) /\ ps ) ) $=
 ( wa w3a an42 3an4anass bitr4i ) ABECDEEACEDBEEACDFBEABCDGACDBHI $.
 $( (New usage is discouraged.) $) 
 4anpull2OLD $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) )
 <-> ( ( ph /\ ch /\ th ) /\ ps ) ) $=
 ( wa w3a anass 3anass anbi1i ancom anbi2i 3bitr4ri bitri ) ABECDEZEABNEZEZA
 CDFZBEZABNGANEZBEANBEZERPANBGQSBACDHIOTABNJKLM $.
 ${
 ad5ant.1 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 ad5ant245 $p |- ( ( ( ( ( ta /\ ph ) /\ et ) /\ ps ) /\ ch ) -> th ) $=
 ( wa 3adant1l ad4ant134 ) EAHBCDFABCDEGIJ $.
 ad5ant234 $p |- ( ( ( ( ( ta /\ ph ) /\ ps ) /\ ch ) /\ et ) -> th ) $=
 ( wa ad4ant234 adantr ) EAHBHCHDFABCDEGIJ $.
 ad5ant235 $p |- ( ( ( ( ( ta /\ ph ) /\ ps ) /\ et ) /\ ch ) -> th ) $=
 ( wa ad4ant234 adantlr ) EAHBHCDFABCDEGIJ $.
 ad5ant123 $p |- ( ( ( ( ( ph /\ ps ) /\ ch ) /\ ta ) /\ et ) -> th ) $=
 ( wa 3expa ad2antrr ) ABHCHDEFABCDGIJ $.
 ad5ant124 $p |- ( ( ( ( ( ph /\ ps ) /\ ta ) /\ ch ) /\ et ) -> th ) $=
 ( wa 3expa ad4ant13 ) ABHCDEFABCDGIJ $.
 $( (New usage is discouraged.) $) 
 ad5ant124OLD $p |- ( ( ( ( ( ph /\ ps ) /\ ta ) /\ ch ) /\ et ) -> th ) $=
 ( wa ad4ant124 adantr ) ABHEHCHDFABCDEGIJ $.
 ad5ant125 $p |- ( ( ( ( ( ph /\ ps ) /\ ta ) /\ et ) /\ ch ) -> th ) $=
 ( wa 3expa ad4ant14 ) ABHCDEFABCDGIJ $.
 $( (New usage is discouraged.) $) 
 ad5ant125OLD $p |- ( ( ( ( ( ph /\ ps ) /\ ta ) /\ et ) /\ ch ) -> th ) $=
 ( wa wi 3expia 2a1d imp41 ) ABHZEFCDMCDIEFABCDGJKL $.
 ad5ant134 $p |- ( ( ( ( ( ph /\ ta ) /\ ps ) /\ ch ) /\ et ) -> th ) $=
 ( ad4ant123 adantl3r ) ABCFDEABCDFGHI $.
 $( (New usage is discouraged.) $) 
 ad5ant134OLD $p |- ( ( ( ( ( ph /\ ta ) /\ ps ) /\ ch ) /\ et ) -> th ) $=
 ( wa ad4ant134 adantr ) AEHBHCHDFABCDEGIJ $.
 ad5ant135 $p |- ( ( ( ( ( ph /\ ta ) /\ ps ) /\ et ) /\ ch ) -> th ) $=
 ( ad4ant124 adantl3r ) ABFCDEABCDFGHI $.
 $( (New usage is discouraged.) $) 
 ad5ant135OLD $p |- ( ( ( ( ( ph /\ ta ) /\ ps ) /\ et ) /\ ch ) -> th ) $=
 ( wa ad4ant134 adantlr ) AEHBHCDFABCDEGIJ $.
 ad5ant145 $p |- ( ( ( ( ( ph /\ ta ) /\ et ) /\ ps ) /\ ch ) -> th ) $=
 ( wa ad4ant134 adantllr ) AEHBCDFABCDEGIJ $.
 $}
 ${
 ad5ant2345.1 $e |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $.
 ad5ant2345 $p |- ( ( ( ( ( et /\ ph ) /\ ps ) /\ ch ) /\ th ) -> ta ) $=
 ( wa wi exp41 adantl imp41 ) FAHBCDEABCDEIIIFABCDEGJKL $.
 $}
 ${
 syl3anc.1 $e |- ( ph -> ps ) $.
 syl3anc.2 $e |- ( ph -> ch ) $.
 syl3anc.3 $e |- ( ph -> th ) $.
 ${
 syl3anc.4 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3anc $p |- ( ph -> ta ) $=
 ( w3a 3jca syl ) ABCDJEABCDFGHKIL $.
 $}
 syl3Xanc.4 $e |- ( ph -> ta ) $.
 ${
 syl13anc.5 $e |- ( ( ps /\ ( ch /\ th /\ ta ) ) -> et ) $.
 syl13anc $p |- ( ph -> et ) $=
 ( w3a 3jca syl2anc ) ABCDELFGACDEHIJMKN $.
 $}
 ${
 syl31anc.5 $e |- ( ( ( ps /\ ch /\ th ) /\ ta ) -> et ) $.
 syl31anc $p |- ( ph -> et ) $=
 ( w3a 3jca syl2anc ) ABCDLEFABCDGHIMJKN $.
 $}
 ${
 syl112anc.5 $e |- ( ( ps /\ ch /\ ( th /\ ta ) ) -> et ) $.
 syl112anc $p |- ( ph -> et ) $=
 ( wa jca syl3anc ) ABCDELFGHADEIJMKN $.
 $}
 ${
 syl121anc.5 $e |- ( ( ps /\ ( ch /\ th ) /\ ta ) -> et ) $.
 syl121anc $p |- ( ph -> et ) $=
 ( wa jca syl3anc ) ABCDLEFGACDHIMJKN $.
 $}
 ${
 syl211anc.5 $e |- ( ( ( ps /\ ch ) /\ th /\ ta ) -> et ) $.
 syl211anc $p |- ( ph -> et ) $=
 ( wa jca syl3anc ) ABCLDEFABCGHMIJKN $.
 $}
 syl23anc.5 $e |- ( ph -> et ) $.
 ${
 syl23anc.6 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta /\ et ) ) -> ze ) $.
 syl23anc $p |- ( ph -> ze ) $=
 ( wa jca syl13anc ) ABCNDEFGABCHIOJKLMP $.
 $}
 ${
 syl32anc.6 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et ) ) -> ze ) $.
 syl32anc $p |- ( ph -> ze ) $=
 ( wa jca syl31anc ) ABCDEFNGHIJAEFKLOMP $.
 $}
 ${
 syl122anc.6 $e |- ( ( ps /\ ( ch /\ th ) /\ ( ta /\ et ) ) -> ze ) $.
 syl122anc $p |- ( ph -> ze ) $=
 ( wa jca syl121anc ) ABCDEFNGHIJAEFKLOMP $.
 $}
 ${
 syl212anc.6 $e |- ( ( ( ps /\ ch ) /\ th /\ ( ta /\ et ) ) -> ze ) $.
 syl212anc $p |- ( ph -> ze ) $=
 ( wa jca syl211anc ) ABCDEFNGHIJAEFKLOMP $.
 $}
 ${
 syl221anc.6 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta ) /\ et ) -> ze ) $.
 syl221anc $p |- ( ph -> ze ) $=
 ( wa jca syl211anc ) ABCDENFGHIADEJKOLMP $.
 $}
 ${
 syl113anc.6 $e |- ( ( ps /\ ch /\ ( th /\ ta /\ et ) ) -> ze ) $.
 syl113anc $p |- ( ph -> ze ) $=
 ( w3a 3jca syl3anc ) ABCDEFNGHIADEFJKLOMP $.
 $}
 ${
 syl131anc.6 $e |- ( ( ps /\ ( ch /\ th /\ ta ) /\ et ) -> ze ) $.
 syl131anc $p |- ( ph -> ze ) $=
 ( w3a 3jca syl3anc ) ABCDENFGHACDEIJKOLMP $.
 $}
 ${
 syl311anc.6 $e |- ( ( ( ps /\ ch /\ th ) /\ ta /\ et ) -> ze ) $.
 syl311anc $p |- ( ph -> ze ) $=
 ( w3a 3jca syl3anc ) ABCDNEFGABCDHIJOKLMP $.
 $}
 syl33anc.6 $e |- ( ph -> ze ) $.
 ${
 syl33anc.7 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et /\ ze ) )
 -> si ) $.
 syl33anc $p |- ( ph -> si ) $=
 ( w3a 3jca syl13anc ) ABCDPEFGHABCDIJKQLMNOR $.
 $}
 ${
 syl222anc.7 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta ) /\ ( et /\ ze ) )
 -> si ) $.
 syl222anc $p |- ( ph -> si ) $=
 ( wa jca syl221anc ) ABCDEFGPHIJKLAFGMNQOR $.
 $}
 ${
 syl123anc.7 $e |- ( ( ps /\ ( ch /\ th ) /\ ( ta /\ et /\ ze ) )
 -> si ) $.
 syl123anc $p |- ( ph -> si ) $=
 ( wa jca syl113anc ) ABCDPEFGHIACDJKQLMNOR $.
 $}
 ${
 syl132anc.7 $e |- ( ( ps /\ ( ch /\ th /\ ta ) /\ ( et /\ ze ) )
 -> si ) $.
 syl132anc $p |- ( ph -> si ) $=
 ( wa jca syl131anc ) ABCDEFGPHIJKLAFGMNQOR $.
 $}
 ${
 syl213anc.7 $e |- ( ( ( ps /\ ch ) /\ th /\ ( ta /\ et /\ ze ) )
 -> si ) $.
 syl213anc $p |- ( ph -> si ) $=
 ( wa jca syl113anc ) ABCPDEFGHABCIJQKLMNOR $.
 $}
 ${
 syl231anc.7 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta /\ et ) /\ ze )
 -> si ) $.
 syl231anc $p |- ( ph -> si ) $=
 ( wa jca syl131anc ) ABCPDEFGHABCIJQKLMNOR $.
 $}
 ${
 syl312anc.7 $e |- ( ( ( ps /\ ch /\ th ) /\ ta /\ ( et /\ ze ) )
 -> si ) $.
 syl312anc $p |- ( ph -> si ) $=
 ( wa jca syl311anc ) ABCDEFGPHIJKLAFGMNQOR $.
 $}
 ${
 syl321anc.7 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et ) /\ ze )
 -> si ) $.
 syl321anc $p |- ( ph -> si ) $=
 ( wa jca syl311anc ) ABCDEFPGHIJKAEFLMQNOR $.
 $}
 syl133anc.7 $e |- ( ph -> si ) $.
 ${
 syl133anc.8 $e |- ( ( ps /\ ( ch /\ th /\ ta ) /\ ( et /\ ze /\ si ) )
 -> rh ) $.
 syl133anc $p |- ( ph -> rh ) $=
 ( w3a 3jca syl131anc ) ABCDEFGHRIJKLMAFGHNOPSQT $.
 $}
 ${
 syl313anc.8 $e |- ( ( ( ps /\ ch /\ th ) /\ ta /\ ( et /\ ze /\ si ) )
 -> rh ) $.
 syl313anc $p |- ( ph -> rh ) $=
 ( w3a 3jca syl311anc ) ABCDEFGHRIJKLMAFGHNOPSQT $.
 $}
 ${
 syl331anc.8 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et /\ ze ) /\ si )
 -> rh ) $.
 syl331anc $p |- ( ph -> rh ) $=
 ( w3a 3jca syl311anc ) ABCDEFGRHIJKLAEFGMNOSPQT $.
 $}
 ${
 syl223anc.8 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta ) /\ ( et /\ ze /\ si )
 ) -> rh ) $.
 syl223anc $p |- ( ph -> rh ) $=
 ( wa jca syl213anc ) ABCDERFGHIJKADELMSNOPQT $.
 $}
 ${
 syl232anc.8 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta /\ et ) /\ ( ze /\ si )
 ) -> rh ) $.
 syl232anc $p |- ( ph -> rh ) $=
 ( wa jca syl231anc ) ABCDEFGHRIJKLMNAGHOPSQT $.
 $}
 ${
 syl322anc.8 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et ) /\ ( ze /\ si )
 ) -> rh ) $.
 syl322anc $p |- ( ph -> rh ) $=
 ( wa jca syl321anc ) ABCDEFGHRIJKLMNAGHOPSQT $.
 $}
 syl233anc.8 $e |- ( ph -> rh ) $.
 ${
 syl233anc.9 $e |- ( ( ( ps /\ ch ) /\ ( th /\ ta /\ et ) /\ ( ze /\ si /\
 rh ) ) -> mu ) $.
 syl233anc $p |- ( ph -> mu ) $=
 ( wa jca syl133anc ) ABCTDEFGHIJABCKLUAMNOPQRSUB $.
 $}
 ${
 syl323anc.9 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et ) /\ ( ze /\ si /\
 rh ) ) -> mu ) $.
 syl323anc $p |- ( ph -> mu ) $=
 ( wa jca syl313anc ) ABCDEFTGHIJKLMAEFNOUAPQRSUB $.
 $}
 ${
 syl332anc.9 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et /\ ze ) /\ ( si /\
 rh ) ) -> mu ) $.
 syl332anc $p |- ( ph -> mu ) $=
 ( wa jca syl331anc ) ABCDEFGHITJKLMNOPAHIQRUASUB $.
 $}
 syl333anc.9 $e |- ( ph -> mu ) $.
 ${
 syl333anc.10 $e |- ( ( ( ps /\ ch /\ th ) /\ ( ta /\ et /\ ze )
 /\ ( si /\ rh /\ mu ) ) -> la ) $.
 syl333anc $p |- ( ph -> la ) $=
 ( w3a 3jca syl331anc ) ABCDEFGHIJUBKLMNOPQAHIJRSTUCUAUD $.
 $}
 $}
 ${
 syl3an1b.1 $e |- ( ph <-> ps ) $.
 syl3an1b.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an1b $p |- ( ( ph /\ ch /\ th ) -> ta ) $=
 ( biimpi syl3an1 ) ABCDEABFHGI $.
 $}
 ${
 syl3an2b.1 $e |- ( ph <-> ch ) $.
 syl3an2b.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an2b $p |- ( ( ps /\ ph /\ th ) -> ta ) $=
 ( biimpi syl3an2 ) ABCDEACFHGI $.
 $}
 ${
 syl3an3b.1 $e |- ( ph <-> th ) $.
 syl3an3b.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an3b $p |- ( ( ps /\ ch /\ ph ) -> ta ) $=
 ( biimpi syl3an3 ) ABCDEADFHGI $.
 $}
 ${
 syl3an1br.1 $e |- ( ps <-> ph ) $.
 syl3an1br.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an1br $p |- ( ( ph /\ ch /\ th ) -> ta ) $=
 ( biimpri syl3an1 ) ABCDEBAFHGI $.
 $}
 ${
 syl3an2br.1 $e |- ( ch <-> ph ) $.
 syl3an2br.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an2br $p |- ( ( ps /\ ph /\ th ) -> ta ) $=
 ( biimpri syl3an2 ) ABCDECAFHGI $.
 $}
 ${
 syl3an3br.1 $e |- ( th <-> ph ) $.
 syl3an3br.2 $e |- ( ( ps /\ ch /\ th ) -> ta ) $.
 syl3an3br $p |- ( ( ps /\ ch /\ ph ) -> ta ) $=
 ( biimpri syl3an3 ) ABCDEDAFHGI $.
 $}
 ${
 syld3an3.1 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 syld3an3.2 $e |- ( ( ph /\ ps /\ th ) -> ta ) $.
 syld3an3 $p |- ( ( ph /\ ps /\ ch ) -> ta ) $=
 ( w3a simp1 simp2 syl3anc ) ABCHABDEABCIABCJFGK $.
 $}
 ${
 syld3an1.1 $e |- ( ( ch /\ ps /\ th ) -> ph ) $.
 syld3an1.2 $e |- ( ( ph /\ ps /\ th ) -> ta ) $.
 syld3an1 $p |- ( ( ch /\ ps /\ th ) -> ta ) $=
 ( w3a simp2 simp3 syl3anc ) CBDHABDEFCBDICBDJGK $.
 $}
 ${
 syld3an2.1 $e |- ( ( ph /\ ch /\ th ) -> ps ) $.
 syld3an2.2 $e |- ( ( ph /\ ps /\ th ) -> ta ) $.
 syld3an2 $p |- ( ( ph /\ ch /\ th ) -> ta ) $=
 ( w3a simp1 simp3 syl3anc ) ACDHABDEACDIFACDJGK $.
 $}
 ${
 syl3anl1.1 $e |- ( ph -> ps ) $.
 syl3anl1.2 $e |- ( ( ( ps /\ ch /\ th ) /\ ta ) -> et ) $.
 syl3anl1 $p |- ( ( ( ph /\ ch /\ th ) /\ ta ) -> et ) $=
 ( w3a 3anim1i sylan ) ACDIBCDIEFABCDGJHK $.
 $}
 ${
 syl3anl2.1 $e |- ( ph -> ch ) $.
 syl3anl2.2 $e |- ( ( ( ps /\ ch /\ th ) /\ ta ) -> et ) $.
 syl3anl2 $p |- ( ( ( ps /\ ph /\ th ) /\ ta ) -> et ) $=
 ( w3a 3anim2i sylan ) BADIBCDIEFACBDGJHK $.
 $}
 ${
 syl3anl3.1 $e |- ( ph -> th ) $.
 syl3anl3.2 $e |- ( ( ( ps /\ ch /\ th ) /\ ta ) -> et ) $.
 syl3anl3 $p |- ( ( ( ps /\ ch /\ ph ) /\ ta ) -> et ) $=
 ( w3a 3anim3i sylan ) BCAIBCDIEFADBCGJHK $.
 $}
 ${
 syl3anl.1 $e |- ( ph -> ps ) $.
 syl3anl.2 $e |- ( ch -> th ) $.
 syl3anl.3 $e |- ( ta -> et ) $.
 syl3anl.4 $e |- ( ( ( ps /\ th /\ et ) /\ ze ) -> si ) $.
 syl3anl $p |- ( ( ( ph /\ ch /\ ta ) /\ ze ) -> si ) $=
 ( w3a 3anim123i sylan ) ACEMBDFMGHABCDEFIJKNLO $.
 $}
 ${
 syl3anr1.1 $e |- ( ph -> ps ) $.
 syl3anr1.2 $e |- ( ( ch /\ ( ps /\ th /\ ta ) ) -> et ) $.
 syl3anr1 $p |- ( ( ch /\ ( ph /\ th /\ ta ) ) -> et ) $=
 ( w3a 3anim1i sylan2 ) ADEICBDEIFABDEGJHK $.
 $}
 ${
 syl3anr2.1 $e |- ( ph -> th ) $.
 syl3anr2.2 $e |- ( ( ch /\ ( ps /\ th /\ ta ) ) -> et ) $.
 syl3anr2 $p |- ( ( ch /\ ( ps /\ ph /\ ta ) ) -> et ) $=
 ( w3a 3anim2i sylan2 ) BAEICBDEIFADBEGJHK $.
 $}
 ${
 syl3anr3.1 $e |- ( ph -> ta ) $.
 syl3anr3.2 $e |- ( ( ch /\ ( ps /\ th /\ ta ) ) -> et ) $.
 syl3anr3 $p |- ( ( ch /\ ( ps /\ th /\ ph ) ) -> et ) $=
 ( w3a 3anim3i sylan2 ) BDAICBDEIFAEBDGJHK $.
 $}
 ${
 3anidm12.1 $e |- ( ( ph /\ ph /\ ps ) -> ch ) $.
 3anidm12 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( 3expib anabsi5 ) ABCAABCDEF $.
 $}
 ${
 3anidm13.1 $e |- ( ( ph /\ ps /\ ph ) -> ch ) $.
 3anidm13 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( 3com23 3anidm12 ) ABCABACDEF $.
 $}
 ${
 3anidm23.1 $e |- ( ( ph /\ ps /\ ps ) -> ch ) $.
 3anidm23 $p |- ( ( ph /\ ps ) -> ch ) $=
 ( 3expa anabss3 ) ABCABBCDEF $.
 $}
 ${
 syl2an3an.1 $e |- ( ph -> ps ) $.
 syl2an3an.2 $e |- ( ph -> ch ) $.
 syl2an3an.3 $e |- ( th -> ta ) $.
 syl2an3an.4 $e |- ( ( ps /\ ch /\ ta ) -> et ) $.
 syl2an3an $p |- ( ( ph /\ th ) -> et ) $=
 ( syl3an 3anidm12 ) ADFABACDEFGHIJKL $.
 $}
 ${
 syl2an23an.1 $e |- ( ph -> ps ) $.
 syl2an23an.2 $e |- ( ph -> ch ) $.
 syl2an23an.3 $e |- ( ( th /\ ph ) -> ta ) $.
 syl2an23an.4 $e |- ( ( ps /\ ch /\ ta ) -> et ) $.
 syl2an23an $p |- ( ( th /\ ph ) -> et ) $=
 ( wa syl2an3an anabss7 ) DAFABCDAKEFGHIJLM $.
 $}
 ${
 3ori.1 $e |- ( ph \/ ps \/ ch ) $.
 3ori $p |- ( ( -. ph /\ -. ps ) -> ch ) $=
 ( wn wa wo ioran w3o df-3or mpbi ori sylbir ) AEBEFABGZECABHNCABCINCGDABC
 JKLM $.
 $}
 3jao $p |- ( ( ( ph -> ps ) /\ ( ch -> ps ) /\ ( th -> ps ) ) ->
 ( ( ph \/ ch \/ th ) -> ps ) ) $=
 ( wi w3o wo jao df-3or syl7bi syl6 3imp ) ABEZCBEZDBEZACDFZBEZMNACGZBEZOQEA
 BCHPRDGSOBACDIRBDHJKL $.
 3jaob $p |- ( ( ( ph \/ ch \/ th ) -> ps ) <->
 ( ( ph -> ps ) /\ ( ch -> ps ) /\ ( th -> ps ) ) ) $=
 ( wo wi wa w3o w3a pm5.53 df-3or imbi1i df-3an 3bitr4i ) ACEDEZBFABFZCBFZGD
 BFZGACDHZBFPQRIACDBJSOBACDKLPQRMN $.
 ${
 3jaoi.1 $e |- ( ph -> ps ) $.
 3jaoi.2 $e |- ( ch -> ps ) $.
 3jaoi.3 $e |- ( th -> ps ) $.
 3jaoi $p |- ( ( ph \/ ch \/ th ) -> ps ) $=
 ( w3o wi 3jaob mpbir3an ) ACDHBIABICBIDBIEFGABCDJK $.
 $( (New usage is discouraged.) $) 
 3jaoiOLD $p |- ( ( ph \/ ch \/ th ) -> ps ) $=
 ( wi w3a w3o 3pm3.2i 3jao ax-mp ) ABHZCBHZDBHZIACDJBHNOPEFGKABCDLM $.
 $}
 ${
 3jaod.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3jaod.2 $e |- ( ph -> ( th -> ch ) ) $.
 3jaod.3 $e |- ( ph -> ( ta -> ch ) ) $.
 3jaod $p |- ( ph -> ( ( ps \/ th \/ ta ) -> ch ) ) $=
 ( wi w3o 3jao syl3anc ) ABCIDCIECIBDEJCIFGHBCDEKL $.
 $}
 ${
 3jaoian.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 3jaoian.2 $e |- ( ( th /\ ps ) -> ch ) $.
 3jaoian.3 $e |- ( ( ta /\ ps ) -> ch ) $.
 3jaoian $p |- ( ( ( ph \/ th \/ ta ) /\ ps ) -> ch ) $=
 ( w3o wi ex 3jaoi imp ) ADEIBCABCJDEABCFKDBCGKEBCHKLM $.
 $}
 ${
 3jaodan.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 3jaodan.2 $e |- ( ( ph /\ th ) -> ch ) $.
 3jaodan.3 $e |- ( ( ph /\ ta ) -> ch ) $.
 3jaodan $p |- ( ( ph /\ ( ps \/ th \/ ta ) ) -> ch ) $=
 ( w3o ex 3jaod imp ) ABDEICABCDEABCFJADCGJAECHJKL $.
 $}
 ${
 mpjao3dan.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 mpjao3dan.2 $e |- ( ( ph /\ th ) -> ch ) $.
 mpjao3dan.3 $e |- ( ( ph /\ ta ) -> ch ) $.
 mpjao3dan.4 $e |- ( ph -> ( ps \/ th \/ ta ) ) $.
 mpjao3dan $p |- ( ph -> ch ) $=
 ( w3o 3jaodan mpdan ) ABDEJCIABCDEFGHKL $.
 $}
 ${
 3jaao.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3jaao.2 $e |- ( th -> ( ta -> ch ) ) $.
 3jaao.3 $e |- ( et -> ( ze -> ch ) ) $.
 3jaao $p |- ( ( ph /\ th /\ et ) -> ( ( ps \/ ta \/ ze ) -> ch ) ) $=
 ( wi w3o 3jao syl3an ) ABCKDECKFGCKBEGLCKHIJBCEGMN $.
 $( (New usage is discouraged.) $) 
 3jaaoOLD $p |- ( ( ph /\ th /\ et ) -> ( ( ps \/ ta \/ ze ) -> ch ) ) $=
 ( w3a wi 3ad2ant1 3ad2ant2 3ad2ant3 3jaod ) ADFKBCEGADBCLFHMDAECLFINFAGCL
 DJOP $.
 $}
 ${
 syl3an9b.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 syl3an9b.2 $e |- ( th -> ( ch <-> ta ) ) $.
 syl3an9b.3 $e |- ( et -> ( ta <-> ze ) ) $.
 syl3an9b $p |- ( ( ph /\ th /\ et ) -> ( ps <-> ze ) ) $=
 ( wb wa sylan9bb 3impa ) ADFBGKADLBEFGABCDEHIMJMN $.
 $}
 ${
 bi3d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 bi3d.2 $e |- ( ph -> ( th <-> ta ) ) $.
 bi3d.3 $e |- ( ph -> ( et <-> ze ) ) $.
 3orbi123d $p |- ( ph -> ( ( ps \/ th \/ et ) <-> ( ch \/ ta \/ ze ) ) ) $=
 ( wo w3o orbi12d df-3or 3bitr4g ) ABDKZFKCEKZGKBDFLCEGLAPQFGABCDEHIMJMBDF
 NCEGNO $.
 3anbi123d $p |- ( ph -> ( ( ps /\ th /\ et ) <-> ( ch /\ ta /\ ze ) ) ) $=
 ( wa w3a anbi12d df-3an 3bitr4g ) ABDKZFKCEKZGKBDFLCEGLAPQFGABCDEHIMJMBDF
 NCEGNO $.
 $}
 ${
 3anbi12d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3anbi12d.2 $e |- ( ph -> ( th <-> ta ) ) $.
 3anbi12d $p |- ( ph -> ( ( ps /\ th /\ et ) <-> ( ch /\ ta /\ et ) ) ) $=
 ( biidd 3anbi123d ) ABCDEFFGHAFIJ $.
 3anbi13d $p |- ( ph -> ( ( ps /\ et /\ th ) <-> ( ch /\ et /\ ta ) ) ) $=
 ( biidd 3anbi123d ) ABCFFDEGAFIHJ $.
 3anbi23d $p |- ( ph -> ( ( et /\ ps /\ th ) <-> ( et /\ ch /\ ta ) ) ) $=
 ( biidd 3anbi123d ) AFFBCDEAFIGHJ $.
 $}
 ${
 3anbi1d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3anbi1d $p |- ( ph -> ( ( ps /\ th /\ ta ) <-> ( ch /\ th /\ ta ) ) ) $=
 ( biidd 3anbi12d ) ABCDDEFADGH $.
 3anbi2d $p |- ( ph -> ( ( th /\ ps /\ ta ) <-> ( th /\ ch /\ ta ) ) ) $=
 ( biidd 3anbi12d ) ADDBCEADGFH $.
 3anbi3d $p |- ( ph -> ( ( th /\ ta /\ ps ) <-> ( th /\ ta /\ ch ) ) ) $=
 ( biidd 3anbi13d ) ADDBCEADGFH $.
 $}
 ${
 3anim123d.1 $e |- ( ph -> ( ps -> ch ) ) $.
 3anim123d.2 $e |- ( ph -> ( th -> ta ) ) $.
 3anim123d.3 $e |- ( ph -> ( et -> ze ) ) $.
 3anim123d $p |- ( ph -> ( ( ps /\ th /\ et ) -> ( ch /\ ta /\ ze ) ) ) $=
 ( wa w3a anim12d df-3an 3imtr4g ) ABDKZFKCEKZGKBDFLCEGLAPQFGABCDEHIMJMBDF
 NCEGNO $.
 3orim123d $p |- ( ph -> ( ( ps \/ th \/ et ) -> ( ch \/ ta \/ ze ) ) ) $=
 ( wo w3o orim12d df-3or 3imtr4g ) ABDKZFKCEKZGKBDFLCEGLAPQFGABCDEHIMJMBDF
 NCEGNO $.
 $}
 ${
 3orim123da.1 $e |- ( ph -> ( ps \/ th \/ et ) ) $.
 3orim123da.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 3orim123da.3 $e |- ( ( ph /\ th ) -> ta ) $.
 3orim123da.4 $e |- ( ( ph /\ et ) -> ze ) $.
 3orim123da $p |- ( ph -> ( ch \/ ta \/ ze ) ) $=
 ( w3o ex 3orim123d mpd ) ABDFLCEGLHABCDEFGABCIMADEJMAFGKMNO $.
 $}
 an6 $p |- ( ( ( ph /\ ps /\ ch ) /\ ( th /\ ta /\ et ) ) <->
 ( ( ph /\ th ) /\ ( ps /\ ta ) /\ ( ch /\ et ) ) ) $=
 ( wa w3a an4 bianbi df-3an anbi12i 3bitr4i ) ABGZCGZDEGZFGZGZADGZBEGZGZCFGZ
 GABCHZDEFHZGSTUBHRNPGUBUANCPFIABDEIJUCOUDQABCKDEFKLSTUBKM $.
 3an6 $p |- ( ( ( ph /\ ps ) /\ ( ch /\ th ) /\ ( ta /\ et ) ) <->
 ( ( ph /\ ch /\ ta ) /\ ( ps /\ th /\ et ) ) ) $=
 ( w3a wa an6 bicomi ) ACEGBDFGHABHCDHEFHGACEBDFIJ $.
 3or6 $p |- ( ( ( ph \/ ps ) \/ ( ch \/ th ) \/ ( ta \/ et ) ) <->
 ( ( ph \/ ch \/ ta ) \/ ( ps \/ th \/ et ) ) ) $=
 ( wo w3o or4 orbi1i bitr2i df-3or orbi12i 3bitr4i ) ABGZCDGZGZEFGZGZACGZEGZ
 BDGZFGZGZOPRHACEHZBDFHZGUDTUBGZRGSTEUBFIUGQRACBDIJKOPRLUEUAUFUCACELBDFLMN
 $.
 ${
 mp3an1.1 $e |- ph $.
 mp3an1.2 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mp3an1 $p |- ( ( ps /\ ch ) -> th ) $=
 ( wa 3expb mpan ) ABCGDEABCDFHI $.
 $}
 ${
 mp3an2.1 $e |- ps $.
 mp3an2.2 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mp3an2 $p |- ( ( ph /\ ch ) -> th ) $=
 ( 3expa mpanl2 ) ABCDEABCDFGH $.
 $}
 ${
 mp3an3.1 $e |- ch $.
 mp3an3.2 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mp3an3 $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa 3expia mpi ) ABGCDEABCDFHI $.
 $}
 ${
 mp3an12.1 $e |- ph $.
 mp3an12.2 $e |- ps $.
 mp3an12.3 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mp3an12 $p |- ( ch -> th ) $=
 ( mp3an1 mpan ) BCDFABCDEGHI $.
 $}
 ${
 mp3an13.1 $e |- ph $.
 mp3an13.2 $e |- ch $.
 mp3an13.3 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mp3an13 $p |- ( ps -> th ) $=
 ( mp3an3 mpan ) ABDEABCDFGHI $.
 $}
 ${
 mp3an23.1 $e |- ps $.
 mp3an23.2 $e |- ch $.
 mp3an23.3 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mp3an23 $p |- ( ph -> th ) $=
 ( mp3an3 mpan2 ) ABDEABCDFGHI $.
 $}
 ${
 mp3an1i.1 $e |- ps $.
 mp3an1i.2 $e |- ( ph -> ( ( ps /\ ch /\ th ) -> ta ) ) $.
 mp3an1i $p |- ( ph -> ( ( ch /\ th ) -> ta ) ) $=
 ( wa wi w3a com12 mp3an1 ) CDHAEBCDAEIFABCDJEGKLK $.
 $}
 ${
 mp3anl1.1 $e |- ph $.
 mp3anl1.2 $e |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ta ) $.
 mp3anl1 $p |- ( ( ( ps /\ ch ) /\ th ) -> ta ) $=
 ( wa wi w3a ex mp3an1 imp ) BCHDEABCDEIFABCJDEGKLM $.
 $}
 ${
 mp3anl2.1 $e |- ps $.
 mp3anl2.2 $e |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ta ) $.
 mp3anl2 $p |- ( ( ( ph /\ ch ) /\ th ) -> ta ) $=
 ( wa wi w3a ex mp3an2 imp ) ACHDEABCDEIFABCJDEGKLM $.
 $}
 ${
 mp3anl3.1 $e |- ch $.
 mp3anl3.2 $e |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ta ) $.
 mp3anl3 $p |- ( ( ( ph /\ ps ) /\ th ) -> ta ) $=
 ( wa wi w3a ex mp3an3 imp ) ABHDEABCDEIFABCJDEGKLM $.
 $}
 ${
 mp3anr1.1 $e |- ps $.
 mp3anr1.2 $e |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $.
 mp3anr1 $p |- ( ( ph /\ ( ch /\ th ) ) -> ta ) $=
 ( wa w3a ancoms mp3anl1 ) CDHAEBCDAEFABCDIEGJKJ $.
 $}
 ${
 mp3anr2.1 $e |- ch $.
 mp3anr2.2 $e |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $.
 mp3anr2 $p |- ( ( ph /\ ( ps /\ th ) ) -> ta ) $=
 ( wa w3a ancoms mp3anl2 ) BDHAEBCDAEFABCDIEGJKJ $.
 $}
 ${
 mp3anr3.1 $e |- th $.
 mp3anr3.2 $e |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $.
 mp3anr3 $p |- ( ( ph /\ ( ps /\ ch ) ) -> ta ) $=
 ( wa w3a ancoms mp3anl3 ) BCHAEBCDAEFABCDIEGJKJ $.
 $}
 ${
 mp3an.1 $e |- ph $.
 mp3an.2 $e |- ps $.
 mp3an.3 $e |- ch $.
 mp3an.4 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mp3an $p |- th $=
 ( mp3an1 mp2an ) BCDFGABCDEHIJ $.
 $}
 ${
 mpd3an3.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 mpd3an3.3 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mpd3an3 $p |- ( ( ph /\ ps ) -> th ) $=
 ( wa 3expa mpdan ) ABGCDEABCDFHI $.
 $}
 ${
 mpd3an23.1 $e |- ( ph -> ps ) $.
 mpd3an23.2 $e |- ( ph -> ch ) $.
 mpd3an23.3 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 mpd3an23 $p |- ( ph -> th ) $=
 ( id syl3anc ) AABCDAHEFGI $.
 $}
 ${
 mp3and.1 $e |- ( ph -> ps ) $.
 mp3and.2 $e |- ( ph -> ch ) $.
 mp3and.3 $e |- ( ph -> th ) $.
 mp3and.4 $e |- ( ph -> ( ( ps /\ ch /\ th ) -> ta ) ) $.
 mp3and $p |- ( ph -> ta ) $=
 ( w3a 3jca mpd ) ABCDJEABCDFGHKIL $.
 $}
 ${
 mp3an12i.1 $e |- ph $.
 mp3an12i.2 $e |- ps $.
 mp3an12i.3 $e |- ( ch -> th ) $.
 mp3an12i.4 $e |- ( ( ph /\ ps /\ th ) -> ta ) $.
 mp3an12i $p |- ( ch -> ta ) $=
 ( mp3an12 syl ) CDEHABDEFGIJK $.
 $}
 ${
 mp3an2i.1 $e |- ph $.
 mp3an2i.2 $e |- ( ps -> ch ) $.
 mp3an2i.3 $e |- ( ps -> th ) $.
 mp3an2i.4 $e |- ( ( ph /\ ch /\ th ) -> ta ) $.
 mp3an2i $p |- ( ps -> ta ) $=
 ( mp3an1 syl2anc ) BCDEGHACDEFIJK $.
 $}
 ${
 mp3an3an.1 $e |- ph $.
 mp3an3an.2 $e |- ( ps -> ch ) $.
 mp3an3an.3 $e |- ( th -> ta ) $.
 mp3an3an.4 $e |- ( ( ph /\ ch /\ ta ) -> et ) $.
 mp3an3an $p |- ( ( ps /\ th ) -> et ) $=
 ( mp3an1 syl2an ) BCEFDHIACEFGJKL $.
 $}
 ${
 mp3an2ani.1 $e |- ph $.
 mp3an2ani.2 $e |- ( ps -> ch ) $.
 mp3an2ani.3 $e |- ( ( ps /\ th ) -> ta ) $.
 mp3an2ani.4 $e |- ( ( ph /\ ch /\ ta ) -> et ) $.
 mp3an2ani $p |- ( ( ps /\ th ) -> et ) $=
 ( wa mp3an3an anabss5 ) BDFABCBDKEFGHIJLM $.
 $}
 ${
 biimp3a.1 $e |- ( ( ph /\ ps ) -> ( ch <-> th ) ) $.
 biimp3a $p |- ( ( ph /\ ps /\ ch ) -> th ) $=
 ( wa biimpa 3impa ) ABCDABFCDEGH $.
 biimp3ar $p |- ( ( ph /\ ps /\ th ) -> ch ) $=
 ( exbiri 3imp ) ABDCABCDEFG $.
 $}
 ${
 3anandis.1 $e |- ( ( ( ph /\ ps ) /\ ( ph /\ ch ) /\ ( ph /\ th ) )
 -> ta ) $.
 3anandis $p |- ( ( ph /\ ( ps /\ ch /\ th ) ) -> ta ) $=
 ( w3a wa simpl simpr1 simpr2 simpr3 syl222anc ) ABCDGZHABACADEANIZABCDJOA
 BCDKOABCDLFM $.
 $}
 ${
 3anandirs.1 $e |- ( ( ( ph /\ th ) /\ ( ps /\ th ) /\ ( ch /\ th ) )
 -> ta ) $.
 3anandirs $p |- ( ( ( ph /\ ps /\ ch ) /\ th ) -> ta ) $=
 ( w3a wa simpl1 simpr simpl2 simpl3 syl222anc ) ABCGZDHADBDCDEABCDINDJZAB
 CDKOABCDLOFM $.
 $}
 ${
 ecase13d.1 $e |- ( ph -> -. ch ) $.
 ecase13d.2 $e |- ( ph -> -. th ) $.
 ecase13d.3 $e |- ( ph -> ( ch \/ ps \/ th ) ) $.
 ecase13d $p |- ( ph -> ps ) $=
 ( wn wo w3o wi 3orass df-or bitri sylib mpd olcnd ) ABDACHZBDIZEACBDJZRSK
 ZGTCSIUACBDLCSMNOPFQ $.
 $}
 ${
 ecase23d.1 $e |- ( ph -> -. ch ) $.
 ecase23d.2 $e |- ( ph -> -. th ) $.
 ecase23d.3 $e |- ( ph -> ( ps \/ ch \/ th ) ) $.
 ecase23d $p |- ( ph -> ps ) $=
 ( wo w3o 3orass sylib wn ioran sylanbrc olcnd ) ABCDHZABCDIBPHGBCDJKACLDL
 PLEFCDMNO $.
 $}
 ${
 ecase33d.1 $e |- ( ph -> -. ps ) $.
 ecase33d.2 $e |- ( ph -> -. ch ) $.
 ecase33d.3 $e |- ( ph -> ( ps \/ ch \/ th ) ) $.
 ecase33d $p |- ( ph -> th ) $=
 ( wo w3o df-3or sylib wn ioran sylanbrc orcnd ) ABCHZDABCDIPDHGBCDJKABLCL
 PLEFBCMNO $.
 $}
 ${
 3ecase.1 $e |- ( -. ph -> th ) $.
 3ecase.2 $e |- ( -. ps -> th ) $.
 3ecase.3 $e |- ( -. ch -> th ) $.
 3ecase.4 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 3ecase $p |- th $=
 ( wi 3exp wn 2a1d pm2.61i pm2.61nii ) BCDABCDIIABCDHJAKDBCELMFGN $.
 $}
 ${
 3biorfd.1 $e |- ( ph -> -. th ) $.
 3bior1fd $p |- ( ph -> ( ( ch \/ ps ) <-> ( th \/ ch \/ ps ) ) ) $=
 ( wo w3o wn wb biorf syl 3orass bitr4di ) ACBFZDNFZDCBGADHNOIEDNJKDCBLM
 $.
 3bior1fand $p |- ( ph -> ( ( ch \/ ps )
 <-> ( ( th /\ ta ) \/ ch \/ ps ) ) ) $=
 ( wa intnanrd 3bior1fd ) ABCDEGADEFHI $.
 3biorfd.2 $e |- ( ph -> -. ch ) $.
 3bior2fd $p |- ( ph -> ( ps <-> ( th \/ ch \/ ps ) ) ) $=
 ( wo w3o wn wb biorf syl 3bior1fd bitrd ) ABCBGZDCBHACIBOJFCBKLABCDEMN $.
 $}
 ${
 3biantd.1 $e |- ( ph -> th ) $.
 3biant1d $p |- ( ph -> ( ( ch /\ ps ) <-> ( th /\ ch /\ ps ) ) ) $=
 ( wa w3a biantrurd 3anass bitr4di ) ACBFZDKFDCBGADKEHDCBIJ $.
 $}
 ${
 intn3and.1 $e |- ( ph -> -. ps ) $.
 intn3an1d $p |- ( ph -> -. ( ps /\ ch /\ th ) ) $=
 ( w3a simp1 nsyl ) ABBCDFEBCDGH $.
 intn3an2d $p |- ( ph -> -. ( ch /\ ps /\ th ) ) $=
 ( w3a simp2 nsyl ) ABCBDFECBDGH $.
 intn3an3d $p |- ( ph -> -. ( ch /\ th /\ ps ) ) $=
 ( w3a simp3 nsyl ) ABCDBFECDBGH $.
 $}
 an3andi $p |- ( ( ph /\ ( ps /\ ch /\ th ) ) <->
 ( ( ph /\ ps ) /\ ( ph /\ ch ) /\ ( ph /\ th ) ) ) $=
 ( wa w3a anandi bianbi df-3an anbi2i 3bitr4i ) ABCEZDEZEZABEZACEZEZADEZEABC
 DFZEOPRFNALERQALDGABCGHSMABCDIJOPRIK $.
 an33rean $p |- (
 ( ( ph /\ ps /\ ch ) /\ ( th /\ ta /\ et ) /\ ( ze /\ si /\ rh ) ) <->
 ( ( ph /\ ta /\ rh ) /\ ( ( ps /\ th ) /\ ( et /\ si ) /\ ( ch /\ ze ) ) )
 ) $=
 ( w3a wa 3anass 3anan12 3anrev bitri 3anbi123i anass anbi2i 3bitr4i df-3an
 3an6 an42 anbi1i 3bitr3i 3bitri ) ABCJZDEFJZGHIJZJABCKZKZEDFKZKZIHGKZKZJAEI
 JZUIUKUMJZKUOBDKZFHKZCGKZJZKUFUJUGULUHUNABCLDEFMUHIHGJUNGHINIHGLOPAUIEUKIUM
 UAUPUTUOUIUKKZUMKZUQURKZUSKZUPUTVAHKZGKVCCKZGKVBVDVEVFGUIUKHKZKZUQURCKKZVEV
 FVHUIDURKZKVIVGVJUIDFHQRBCDURUBOUIUKHQUQURCQSUCVAHGQVCCGQUDUIUKUMTUQURUSTSR
 UE $.
 3orel2 $p |- ( -. ps -> ( ( ph \/ ps \/ ch ) -> ( ph \/ ch ) ) ) $=
 ( w3o wn wo 3orcoma 3orel1 biimtrid ) ABCDBACDBEACFABCGBACHI $.
 3orel3 $p |- ( -. ch -> ( ( ph \/ ps \/ ch ) -> ( ph \/ ps ) ) ) $=
 ( w3o wo wn df-3or orel2 biimtrid ) ABCDABEZCECFJABCGCJHI $.
 3orel13 $p |- ( ( -. ph /\ -. ch ) -> ( ( ph \/ ps \/ ch ) -> ps ) ) $=
 ( wn w3o wo 3orel3 orel1 sylan9r ) CDABCEABFADBABCGABHI $.
 ${
 3pm3.2ni.1 $e |- -. ph $.
 3pm3.2ni.2 $e |- -. ps $.
 3pm3.2ni.3 $e |- -. ch $.
 3pm3.2ni $p |- -. ( ph \/ ps \/ ch ) $=
 ( w3o wo pm3.2ni df-3or mtbir ) ABCGABHZCHLCABDEIFIABCJK $.
 $}
 ${
 an42ds.1 $e |- ( ( ( ( ph /\ ps ) /\ ch ) /\ th ) -> ta ) $.
 an42ds $p |- ( ( ( ( ph /\ th ) /\ ch ) /\ ps ) -> ta ) $=
 ( wa an32 anbi1i 3bitr3i sylbir ) ADGZCGBGZABGZCGDGZENDGZCGLBGZCGOMPQCABD
 HINDCHLBCHJFK $.
 $}
 $c -/\ $. 
 wnan $a wff ( ph -/\ ps ) $.
 df-nan $a |- ( ( ph -/\ ps ) <-> -. ( ph /\ ps ) ) $.
 nanan $p |- ( ( ph /\ ps ) <-> -. ( ph -/\ ps ) ) $=
 ( wnan wa df-nan con2bii ) ABCABDABEF $.
 dfnan2 $p |- ( ( ph -/\ ps ) <-> ( ph -> -. ps ) ) $=
 ( wnan wa wn wi df-nan imnan bitr4i ) ABCABDEABEFABGABHI $.
 nanor $p |- ( ( ph -/\ ps ) <-> ( -. ph \/ -. ps ) ) $=
 ( wnan wa wn wo df-nan ianor bitri ) ABCABDEAEBEFABGABHI $.
 nancom $p |- ( ( ph -/\ ps ) <-> ( ps -/\ ph ) ) $=
 ( wn wi wnan con2b dfnan2 3bitr4i ) ABCDBACDABEBAEABFABGBAGH $.
 nannan $p |- ( ( ph -/\ ( ps -/\ ch ) ) <-> ( ph -> ( ps /\ ch ) ) ) $=
 ( wnan wn wi wa dfnan2 nanan imbi2i bitr4i ) ABCDZDALEZFABCGZFALHNMABCIJK
 $.
 nanim $p |- ( ( ph -> ps ) <-> ( ph -/\ ( ps -/\ ps ) ) ) $=
 ( wnan wa wi nannan anidmdbi bitr2i ) ABBCCABBDEABEABBFABGH $.
 nannot $p |- ( -. ph <-> ( ph -/\ ph ) ) $=
 ( wnan wn wi dfnan2 pm4.8 bitr2i ) AABAACZDHAAEAFG $.
 nanbi $p |- ( ( ph <-> ps ) <->
 ( ( ph -/\ ps ) -/\ ( ( ph -/\ ph ) -/\ ( ps -/\ ps ) ) ) ) $=
 ( wb wnan wa wi wn dfbi3 df-nan bicomi nannot anbi12i imbi12i 3bitri nannan
 wo df-or bitr4i ) ABCZABDZAADZBBDZEZFZTUAUBDDSABEZAGZBGZEZPUEGZUHFUDABHUEUH
 QUITUHUCTUIABIJUFUAUGUBAKBKLMNTUAUBOR $.
 nanbi1 $p |- ( ( ph <-> ps ) -> ( ( ph -/\ ch ) <-> ( ps -/\ ch ) ) ) $=
 ( wb wn wi wnan imbi1 dfnan2 3bitr4g ) ABDACEZFBKFACGBCGABKHACIBCIJ $.
 nanbi2 $p |- ( ( ph <-> ps ) -> ( ( ch -/\ ph ) <-> ( ch -/\ ps ) ) ) $=
 ( wb wnan nanbi1 nancom 3bitr4g ) ABDACEBCECAECBEABCFCAGCBGH $.
 nanbi12 $p |- ( ( ( ph <-> ps ) /\ ( ch <-> th ) ) ->
 ( ( ph -/\ ch ) <-> ( ps -/\ th ) ) ) $=
 ( wb wnan nanbi1 nanbi2 sylan9bb ) ABEACFBCFCDEBDFABCGCDBHI $.
 ${
 nanbii.1 $e |- ( ph <-> ps ) $.
 nanbi1i $p |- ( ( ph -/\ ch ) <-> ( ps -/\ ch ) ) $=
 ( wb wnan nanbi1 ax-mp ) ABEACFBCFEDABCGH $.
 nanbi2i $p |- ( ( ch -/\ ph ) <-> ( ch -/\ ps ) ) $=
 ( wb wnan nanbi2 ax-mp ) ABECAFCBFEDABCGH $.
 nanbi12i.2 $e |- ( ch <-> th ) $.
 nanbi12i $p |- ( ( ph -/\ ch ) <-> ( ps -/\ th ) ) $=
 ( wb wnan nanbi12 mp2an ) ABGCDGACHBDHGEFABCDIJ $.
 $}
 ${
 nanbid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 nanbi1d $p |- ( ph -> ( ( ps -/\ th ) <-> ( ch -/\ th ) ) ) $=
 ( wb wnan nanbi1 syl ) ABCFBDGCDGFEBCDHI $.
 nanbi2d $p |- ( ph -> ( ( th -/\ ps ) <-> ( th -/\ ch ) ) ) $=
 ( wb wnan nanbi2 syl ) ABCFDBGDCGFEBCDHI $.
 nanbi12d.2 $e |- ( ph -> ( th <-> ta ) ) $.
 nanbi12d $p |- ( ph -> ( ( ps -/\ th ) <-> ( ch -/\ ta ) ) ) $=
 ( wb wnan nanbi12 syl2anc ) ABCHDEHBDICEIHFGBCDEJK $.
 $}
 nanass $p |- ( ( ph <-> ch ) <->
 ( ( ( ph -/\ ps ) -/\ ch ) <-> ( ph -/\ ( ps -/\ ch ) ) ) ) $=
 ( wb bicom1 nanbi2 nanbi12d wa wi nannan simpr imim2i sylbi wn nanan sylbir
 wnan simpl nancom bitri impbid21d pm5.1im syl2imc impbii nanbi2i bibi1i
 bija ) ACDZCBAQZQZABCQZQZDZABQZCQZULDUHUMUHCAUIUKACEACBFGUJULUHUJULACULABCH
 ZIACIABCJUPCABCKLMUJCBAHZICAICBAJUQACBAKLMUAULNZAUJNZCUHURAUKHAAUKOAUKRPUSC
 UIHCCUIOCUIRPACUBUCUGUDUJUOULUJCUNQUOUIUNCBASUECUNSTUFT $.
 $c \/_ $. 
 wxo $a wff ( ph \/_ ps ) $.
 df-xor $a |- ( ( ph \/_ ps ) <-> -. ( ph <-> ps ) ) $.
 xnor $p |- ( ( ph <-> ps ) <-> -. ( ph \/_ ps ) ) $=
 ( wxo wb df-xor con2bii ) ABCABDABEF $.
 xorcom $p |- ( ( ph \/_ ps ) <-> ( ps \/_ ph ) ) $=
 ( wxo wb wn df-xor bicom xchbinx bitr4i ) ABCZBADZEBACJABDKABFABGHBAFI $.
 xorass $p |- ( ( ( ph \/_ ps ) \/_ ch ) <-> ( ph \/_ ( ps \/_ ch ) ) ) $=
 ( wxo wb xor3 biass xnor bibi1i bibi2i 3bitr3i nbbn 3bitr2ri df-xor 3bitr4i
 wn ) ABDZCEPZABCDZEPZQCDASDTASPZEZQPZCEZRASFABEZCEABCEZEUDUBABCGUEUCCABHIUF
 UAABCHJKQCLMQCNASNO $.
 excxor $p |- ( ( ph \/_ ps ) <-> ( ( ph /\ -. ps ) \/ ( -. ph /\ ps ) ) ) $=
 ( wxo wb wn wa wo df-xor xor ancom orbi2i 3bitri ) ABCABDEABEFZBAEZFZGMNBFZ
 GABHABIOPMBNJKL $.
 xor2 $p |- ( ( ph \/_ ps ) <-> ( ( ph \/ ps ) /\ -. ( ph /\ ps ) ) ) $=
 ( wxo wb wn wo wa df-xor nbi2 bitri ) ABCABDEABFABGEGABHABIJ $.
 xoror $p |- ( ( ph \/_ ps ) -> ( ph \/ ps ) ) $=
 ( wxo wo wa wn xor2 simplbi ) ABCABDABEFABGH $.
 xornan $p |- ( ( ph \/_ ps ) -> -. ( ph /\ ps ) ) $=
 ( wxo wo wa wn xor2 simprbi ) ABCABDABEFABGH $.
 xornan2 $p |- ( ( ph \/_ ps ) -> ( ph -/\ ps ) ) $=
 ( wxo wa wn wnan xornan df-nan sylibr ) ABCABDEABFABGABHI $.
 xorneg2 $p |- ( ( ph \/_ -. ps ) <-> -. ( ph \/_ ps ) ) $=
 ( wn wxo wb df-xor pm5.18 xnor 3bitr2i ) ABCZDAJECABEABDCAJFABGABHI $.
 xorneg1 $p |- ( ( -. ph \/_ ps ) <-> -. ( ph \/_ ps ) ) $=
 ( wn wxo xorcom xorneg2 xchbinx bitri ) ACZBDBIDZABDZCIBEJBADKBAFBAEGH $.
 xorneg $p |- ( ( -. ph \/_ -. ps ) <-> ( ph \/_ ps ) ) $=
 ( wn wxo xorneg1 xorneg2 con2bii bitr4i ) ACBCZDAIDZCABDZAIEJKABFGH $.
 ${
 xorbi12.1 $e |- ( ph <-> ps ) $.
 xorbi12.2 $e |- ( ch <-> th ) $.
 xorbi12i $p |- ( ( ph \/_ ch ) <-> ( ps \/_ th ) ) $=
 ( wxo wb wn df-xor bibi12i xchbinx bitr4i ) ACGZBDHZIBDGNACHOACJABCDEFKLB
 DJM $.
 $}
 ${
 xor12d.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 xor12d.2 $e |- ( ph -> ( th <-> ta ) ) $.
 xorbi12d $p |- ( ph -> ( ( ps \/_ th ) <-> ( ch \/_ ta ) ) ) $=
 ( wb wn wxo bibi12d notbid df-xor 3bitr4g ) ABDHZICEHZIBDJCEJAOPABCDEFGKL
 BDMCEMN $.
 $}
 anxordi $p |- ( ( ph /\ ( ps \/_ ch ) ) <->
 ( ( ph /\ ps ) \/_ ( ph /\ ch ) ) ) $=
 ( wb wn wa wxo xordi df-xor anbi2i 3bitr4i ) ABCDEZFABFZACFZDEABCGZFMNGABCH
 OLABCIJMNIK $.
 xorexmid $p |- ( ph \/_ -. ph ) $=
 ( wn wxo wb pm5.19 df-xor mpbir ) AABZCAHDBAEAHFG $.
 $c -\/ $. 
 wnor $a wff ( ph -\/ ps ) $.
 df-nor $a |- ( ( ph -\/ ps ) <-> -. ( ph \/ ps ) ) $.
 norcom $p |- ( ( ph -\/ ps ) <-> ( ps -\/ ph ) ) $=
 ( wnor wo wn df-nor orcom xchbinx bitr4i ) ABCZBADZEBACJABDKABFABGHBAFI $.
 nornot $p |- ( -. ph <-> ( ph -\/ ph ) ) $=
 ( wnor wn wo df-nor oridm xchbinx bicomi ) AABZACIAADAAAEAFGH $.
 noran $p |- ( ( ph /\ ps ) <-> ( ( ph -\/ ph ) -\/ ( ps -\/ ps ) ) ) $=
 ( wa wnor wo wn anor nornot orbi12i xchbinx df-nor bitr4i ) ABCZAADZBBDZEZF
 NODMAFZBFZEPABGQNROAHBHIJNOKL $.
 noror $p |- ( ( ph \/ ps ) <-> ( ( ph -\/ ps ) -\/ ( ph -\/ ps ) ) ) $=
 ( wo wnor wn df-nor con2bii nornot bitri ) ABCZABDZEKKDKJABFGKHI $.
 norasslem1 $p |- ( ( ( ph \/ ps ) -> ch ) <-> ( ( ph -\/ ps ) \/ ch ) ) $=
 ( wo wi wn wnor imor df-nor orbi1i bitr4i ) ABDZCELFZCDABGZCDLCHNMCABIJK $.
 norasslem2 $p |- ( ph -> ( ps <-> ( ( ph \/ ch ) -> ps ) ) ) $=
 ( wo wi wb biimt orcs ) ACBACDZBEFIBGH $.
 norasslem3 $p |- ( -. ph -> ( ( ps -> ch ) <-> ( ( ph \/ ps ) -> ch ) ) ) $=
 ( wn wo biorf imbi1d ) ADBABECABFG $.
 norass $p |- ( ( ph <-> ch ) <->
 ( ( ( ph -\/ ps ) -\/ ch ) <-> ( ph -\/ ( ps -\/ ch ) ) ) ) $=
 ( wnor wo wb wn notbi wi norasslem1 bibi12i bicom norasslem2 bibi12d bitrid
 impimprbi norasslem3 pm2.61i 3bitr4i df-nor norcom orbi1i orcom ) ABDZCEZAB
 CDZEZFZUEGZUGGZFACFZUDCDZAUFDZFUEUGHBAECIZBCEAIZFZBADZCEZUFAEZFUKUHUNURUOUS
 BACJBCAJKBUKUPFUKCAFBUPACLBCUNAUOBCAMBACMNOUKACIZCAIZFBGZUPACPVBUTUNVAUOBAC
 QBCAQNORUEURUGUSUDUQCABUAUBAUFUCKSULUIUMUJUDCTAUFTKS $.
 $c A. $. 
 $c setvar $. 
 ${
 $v x $.
 vx.wal $f setvar x $.
 wal $a wff A. x ph $.
 $}
 $c class $.
 ${
 $v x $.
 vx.cv $f setvar x $.
 cv $a class x $.
 $}
 $c = $. 
 ${
 $v A $.
 $v B $.
 cA.wceq $f class A $.
 cB.wceq $f class B $.
 wceq $a wff A = B $.
 $}
 $c T. $. 
 wtru $a wff T. $.
 ${
 $v x $.
 $v y $.
 vx.tru $f setvar x $.
 vy.tru $f setvar y $.
 trujust $p |- ( ( A. x x = x -> A. x x = x )
 <-> ( A. y y = y -> A. y y = y ) ) $=
 ( cv wceq wal monothetic ) ACZGDAEBCZHDBEF $.
 $( (New usage is discouraged.) $) 
 df-tru $a |- ( T. <-> ( A. x x = x -> A. x x = x ) ) $.
 tru $p |- T. $=
 ( vx.tru wtru cv wceq wal wi id df-tru mpbir ) BACZJDAEZKFKGAHI $.
 $}
 $( (New usage is discouraged.) $) 
 dftru2 $p |- ( T. <-> ( ph -> ph ) ) $=
 ( wtru wi tru id 2th ) BAACDAEF $.
 trut $p |- ( ph <-> ( T. -> ph ) ) $=
 ( wtru tru a1bi ) BACD $.
 ${
 mptru.1 $e |- ( T. -> ph ) $.
 mptru $p |- ph $=
 ( wtru tru ax-mp ) CADBE $.
 $}
 tbtru $p |- ( ph <-> ( ph <-> T. ) ) $=
 ( wtru tru tbt ) BACD $.
 ${
 bitru.1 $e |- ph $.
 bitru $p |- ( ph <-> T. ) $=
 ( wtru tru 2th ) ACBDE $.
 $}
 trud $p |- ( ph -> T. ) $=
 ( wtru tru a1i ) BACD $.
 truan $p |- ( ( T. /\ ph ) <-> ph ) $=
 ( wtru wa tru biantrur bicomi ) ABACBADEF $.
 $c F. $. 
 wfal $a wff F. $.
 df-fal $a |- ( F. <-> -. T. ) $.
 fal $p |- -. F. $=
 ( wfal wtru wn tru notnoti df-fal mtbir ) ABCBDEFG $.
 nbfal $p |- ( -. ph <-> ( ph <-> F. ) ) $=
 ( wfal fal nbn ) BACD $.
 ${
 bifal.1 $e |- -. ph $.
 bifal $p |- ( ph <-> F. ) $=
 ( wfal fal 2false ) ACBDE $.
 $}
 falim $p |- ( F. -> ph ) $=
 ( wfal fal pm2.21i ) BACD $.
 falimd $p |- ( ( ph /\ F. ) -> ps ) $=
 ( wfal falim adantl ) CBABDE $.
 dfnot $p |- ( -. ph <-> ( ph -> F. ) ) $=
 ( wfal wn wi wb fal mtt ax-mp ) BCACABDEFBAGH $.
 ${
 inegd.1 $e |- ( ( ph /\ ps ) -> F. ) $.
 inegd $p |- ( ph -> -. ps ) $=
 ( wfal wi wn ex dfnot sylibr ) ABDEBFABDCGBHI $.
 $}
 ${
 efald.1 $e |- ( ( ph /\ -. ps ) -> F. ) $.
 efald $p |- ( ph -> ps ) $=
 ( wn inegd notnotrd ) ABABDCEF $.
 $}
 ${
 pm2.21fal.1 $e |- ( ph -> ps ) $.
 pm2.21fal.2 $e |- ( ph -> -. ps ) $.
 pm2.21fal $p |- ( ph -> F. ) $=
 ( wfal pm2.21dd ) ABECDF $.
 $}
 truimtru $p |- ( ( T. -> T. ) <-> T. ) $=
 ( wtru wi id bitru ) AABACD $.
 truimfal $p |- ( ( T. -> F. ) <-> F. ) $=
 ( wfal wtru wi trut bicomi ) ABACADE $.
 falimtru $p |- ( ( F. -> T. ) <-> T. ) $=
 ( wfal wtru wi trud bitru ) ABCADE $.
 falimfal $p |- ( ( F. -> F. ) <-> T. ) $=
 ( wfal wi id bitru ) AABACD $.
 nottru $p |- ( -. T. <-> F. ) $=
 ( wfal wtru wn df-fal bicomi ) ABCDE $.
 notfal $p |- ( -. F. <-> T. ) $=
 ( wfal wn fal bitru ) ABCD $.
 trubitru $p |- ( ( T. <-> T. ) <-> T. ) $=
 ( wtru wb biid bitru ) AABACD $.
 falbitru $p |- ( ( F. <-> T. ) <-> F. ) $=
 ( wfal wtru wb tbtru bicomi ) AABCADE $.
 trubifal $p |- ( ( T. <-> F. ) <-> F. ) $=
 ( wtru wfal wb bicom falbitru bitri ) ABCBACBABDEF $.
 falbifal $p |- ( ( F. <-> F. ) <-> T. ) $=
 ( wfal wb biid bitru ) AABACD $.
 truantru $p |- ( ( T. /\ T. ) <-> T. ) $=
 ( wtru anidm ) AB $.
 truanfal $p |- ( ( T. /\ F. ) <-> F. ) $=
 ( wfal truan ) AB $.
 falantru $p |- ( ( F. /\ T. ) <-> F. ) $=
 ( wfal wtru wa fal intnanr bifal ) ABCABDEF $.
 falanfal $p |- ( ( F. /\ F. ) <-> F. ) $=
 ( wfal anidm ) AB $.
 truortru $p |- ( ( T. \/ T. ) <-> T. ) $=
 ( wtru oridm ) AB $.
 truorfal $p |- ( ( T. \/ F. ) <-> T. ) $=
 ( wtru wfal wo tru orci bitru ) ABCABDEF $.
 falortru $p |- ( ( F. \/ T. ) <-> T. ) $=
 ( wfal wtru wo tru olci bitru ) ABCBADEF $.
 falorfal $p |- ( ( F. \/ F. ) <-> F. ) $=
 ( wfal oridm ) AB $.
 trunantru $p |- ( ( T. -/\ T. ) <-> F. ) $=
 ( wtru wnan wn wfal nannot nottru bitr3i ) AABACDAEFG $.
 trunanfal $p |- ( ( T. -/\ F. ) <-> T. ) $=
 ( wtru wfal wnan wn wa df-nan truanfal xchbinx notfal bitri ) ABCZBDAKABEBA
 BFGHIJ $.
 falnantru $p |- ( ( F. -/\ T. ) <-> T. ) $=
 ( wfal wtru wnan nancom trunanfal bitri ) ABCBACBABDEF $.
 falnanfal $p |- ( ( F. -/\ F. ) <-> T. ) $=
 ( wfal wnan wn wtru nannot notfal bitr3i ) AABACDAEFG $.
 truxortru $p |- ( ( T. \/_ T. ) <-> F. ) $=
 ( wtru wxo wn wfal wb df-xor trubitru xchbinx nottru bitri ) AABZACDKAAEAAA
 FGHIJ $.
 truxorfal $p |- ( ( T. \/_ F. ) <-> T. ) $=
 ( wtru wfal wxo wn wb df-xor trubifal xchbinx notfal bitri ) ABCZBDAKABEBAB
 FGHIJ $.
 falxortru $p |- ( ( F. \/_ T. ) <-> T. ) $=
 ( wfal wtru wxo xorcom truxorfal bitri ) ABCBACBABDEF $.
 falxorfal $p |- ( ( F. \/_ F. ) <-> F. ) $=
 ( wfal wxo wtru wn wb df-xor falbifal xchbinx nottru bitri ) AABZCDAKAAECAA
 FGHIJ $.
 trunortru $p |- ( ( T. -\/ T. ) <-> F. ) $=
 ( wtru wnor wn wfal wo df-nor truortru xchbinx df-fal bitr4i ) AABZACDKAAEA
 AAFGHIJ $.
 trunorfal $p |- ( ( T. -\/ F. ) <-> F. ) $=
 ( wtru wfal wnor wn wo df-nor truorfal xchbinx df-fal bitr4i ) ABCZADBKABEA
 ABFGHIJ $.
 falnortru $p |- ( ( F. -\/ T. ) <-> F. ) $=
 ( wfal wtru wnor norcom trunorfal bitri ) ABCBACAABDEF $.
 falnorfal $p |- ( ( F. -\/ F. ) <-> T. ) $=
 ( wfal wnor wn wtru wo df-nor falorfal xchbinx notfal bitri ) AABZACDKAAEAA
 AFGHIJ $.
 $c hadd $.
 whad $a wff hadd ( ph , ps , ch ) $.
 df-had $a |- ( hadd ( ph , ps , ch ) <-> ( ( ph \/_ ps ) \/_ ch ) ) $.
 ${
 hadbid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 hadbid.2 $e |- ( ph -> ( th <-> ta ) ) $.
 hadbid.3 $e |- ( ph -> ( et <-> ze ) ) $.
 hadbi123d $p |- ( ph ->
 ( hadd ( ps , th , et ) <-> hadd ( ch , ta , ze ) ) ) $=
 ( wxo whad xorbi12d df-had 3bitr4g ) ABDKZFKCEKZGKBDFLCEGLAPQFGABCDEHIMJM
 BDFNCEGNO $.
 $}
 ${
 hadbii.1 $e |- ( ph <-> ps ) $.
 hadbii.2 $e |- ( ch <-> th ) $.
 hadbii.3 $e |- ( ta <-> et ) $.
 hadbi123i $p |- ( hadd ( ph , ch , ta ) <-> hadd ( ps , th , et ) ) $=
 ( whad wb wtru a1i hadbi123d mptru ) ACEJBDFJKLABCDEFABKLGMCDKLHMEFKLIMNO
 $.
 $}
 hadass $p |- ( hadd ( ph , ps , ch ) <-> ( ph \/_ ( ps \/_ ch ) ) ) $=
 ( whad wxo df-had xorass bitri ) ABCDABECEABCEEABCFABCGH $.
 hadbi $p |- ( hadd ( ph , ps , ch ) <-> ( ( ph <-> ps ) <-> ch ) ) $=
 ( wxo wb wn whad df-xor df-had xnor bibi1i nbbn bitri 3bitr4i ) ABDZCDOCEFZ
 ABCGABEZCEZOCHABCIROFZCEPQSCABJKOCLMN $.
 hadcoma $p |- ( hadd ( ph , ps , ch ) <-> hadd ( ps , ph , ch ) ) $=
 ( wb whad bicom bibi1i hadbi 3bitr4i ) ABDZCDBADZCDABCEBACEJKCABFGABCHBACHI
 $.
 hadcomb $p |- ( hadd ( ph , ps , ch ) <-> hadd ( ph , ch , ps ) ) $=
 ( wxo whad biid xorcom xorbi12i hadass 3bitr4i ) ABCDZDACBDZDABCEACBEAAKLAF
 BCGHABCIACBIJ $.
 hadrot $p |- ( hadd ( ph , ps , ch ) <-> hadd ( ps , ch , ph ) ) $=
 ( whad hadcoma hadcomb bitri ) ABCDBACDBCADABCEBACFG $.
 hadnot $p |- ( -. hadd ( ph , ps , ch ) <->
 hadd ( -. ph , -. ps , -. ch ) ) $=
 ( wb wn whad notbi bibi1i xor3 hadbi xchnxbir 3bitr4i ) ABDZCEZDZAEZBEZDZND
 ABCFZEPQNFMRNABGHMCDOSMCIABCJKPQNJL $.
 had1 $p |- ( ph <-> ( hadd ( ph , ps , ch ) <-> ( ps <-> ch ) ) ) $=
 ( whad wb hadrot hadbi bitri birot mpbir ) AABCDZBCEZEEKLAEZEKBCADMABCFBCAG
 HAKLIJ $.
 had0 $p |- ( -. ph <-> ( hadd ( ph , ps , ch ) <-> ( ps \/_ ch ) ) ) $=
 ( whad wxo wb wn hadrot df-had df-xor xor3 bitri biass mpbir bicomi ) ABCDZ
 BCEZFZAGZRSFPQSFZFPBCADZTABCHUAQAEZTBCAIUBQAFGTQAJQAKLLLPQSMNO $.
 $( (New usage is discouraged.) $) 
 had1OLD $p |- ( ph -> ( hadd ( ph , ps , ch ) <-> ( ps <-> ch ) ) ) $=
 ( whad wb hadrot hadbi bitri biass mpbir biimpri ) ABCDZBCEZEZANAELMAEZELBC
 ADOABCFBCAGHLMAIJK $.
 $( (New usage is discouraged.) $) 
 had0OLD $p |- ( -. ph -> ( hadd ( ph , ps , ch ) <-> ( ps \/_ ch ) ) ) $=
 ( wn whad wxo wb had1OLD hadnot xnor notbi bitr3i 3bitr4g con4bid ) ADZABCE
 ZBCFZOOBDZCDZERSGZPDQDZORSHABCIUABCGTBCJBCKLMN $.
 hadifp $p |-
 ( hadd ( ph , ps , ch ) <-> if- ( ph , ( ps <-> ch ) , ( ps \/_ ch ) ) ) $=
 ( whad wb wxo had1 biimpi wn had0 casesifp ) AABCDZBCEZBCFZALMEABCGHAILNEAB
 CJHK $.
 $( (New usage is discouraged.) $) 
 hadifpOLD $p |-
 ( hadd ( ph , ps , ch ) <-> if- ( ph , ( ps <-> ch ) , ( ps \/_ ch ) ) ) $=
 ( whad wb wxo had1OLD had0OLD casesifp ) AABCDBCEBCFABCGABCHI $.
 $c cadd $.
 wcad $a wff cadd ( ph , ps , ch ) $.
 df-cad $a |- ( cadd ( ph , ps , ch ) <->
 ( ( ph /\ ps ) \/ ( ch /\ ( ph \/_ ps ) ) ) ) $.
 cador $p |- ( cadd ( ph , ps , ch ) <->
 ( ( ph /\ ps ) \/ ( ph /\ ch ) \/ ( ps /\ ch ) ) ) $=
 ( wa wxo wo wcad w3o wn xor2 rbaib anbi1d ancom andir 3bitr3g pm5.74i df-or
 wi 3bitr4i df-cad 3orass ) ABDZCABEZDZFZUBACDZBCDZFZFZABCGUBUFUGHUBIZUDRUJU
 HRUEUIUJUDUHUJUCCDABFZCDUDUHUJUCUKCUCUKUJABJKLUCCMABCNOPUBUDQUBUHQSABCTUBUF
 UGUAS $.
 cadan $p |- ( cadd ( ph , ps , ch ) <->
 ( ( ph \/ ps ) /\ ( ph \/ ch ) /\ ( ps \/ ch ) ) ) $=
 ( wcad wo w3a w3o df-3or cador andi orbi1i 3bitr4i ordir ordi orcom animorl
 wa wi wb bitr4i pm4.72 mpbi anbi12i 3bitri df-3an ) ABCDZABEZACEZQZBCEZQZUG
 UHUJFUFAUJQZBCQZEZAUMEZUJUMEZQUKABQZACQZUMGUQUREZUMEUFUNUQURUMHABCIULUSUMAB
 CJKLAUJUMMUOUIUPUJABCNUPUMUJEZUJUJUMOUMUJRUJUTSBCCPUMUJUAUBTUCUDUGUHUJUET
 $.
 ${
 cadbid.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 cadbid.2 $e |- ( ph -> ( th <-> ta ) ) $.
 cadbid.3 $e |- ( ph -> ( et <-> ze ) ) $.
 cadbi123d $p |- ( ph ->
 ( cadd ( ps , th , et ) <-> cadd ( ch , ta , ze ) ) ) $=
 ( wa wxo wo wcad anbi12d xorbi12d orbi12d df-cad 3bitr4g ) ABDKZFBDLZKZMC
 EKZGCELZKZMBDFNCEGNATUCUBUEABCDEHIOAFGUAUDJABCDEHIPOQBDFRCEGRS $.
 $}
 ${
 cadbii.1 $e |- ( ph <-> ps ) $.
 cadbii.2 $e |- ( ch <-> th ) $.
 cadbii.3 $e |- ( ta <-> et ) $.
 cadbi123i $p |- ( cadd ( ph , ch , ta ) <-> cadd ( ps , th , et ) ) $=
 ( wcad wb wtru a1i cadbi123d mptru ) ACEJBDFJKLABCDEFABKLGMCDKLHMEFKLIMNO
 $.
 $}
 cadcoma $p |- ( cadd ( ph , ps , ch ) <-> cadd ( ps , ph , ch ) ) $=
 ( wa wxo wo wcad ancom xorcom anbi2i orbi12i df-cad 3bitr4i ) ABDZCABEZDZFB
 ADZCBAEZDZFABCGBACGNQPSABHORCABIJKABCLBACLM $.
 cadcomb $p |- ( cadd ( ph , ps , ch ) <-> cadd ( ph , ch , ps ) ) $=
 ( wcad wo w3a cadan 3ancoma orcom 3anbi3i 3bitri bitr4i ) ABCDZACEZABEZCBEZ
 FZACBDMONBCEZFNORFQABCGONRHRPNOBCIJKACBGL $.
 cadrot $p |- ( cadd ( ph , ps , ch ) <-> cadd ( ps , ch , ph ) ) $=
 ( wcad cadcoma cadcomb bitri ) ABCDBACDBCADABCEBACFG $.
 cadnot $p |- ( -. cadd ( ph , ps , ch ) <->
 cadd ( -. ph , -. ps , -. ch ) ) $=
 ( wa wn w3a wo wcad ianor 3anbi123i w3o 3ioran cador xchnxbir cadan 3bitr4i
 ) ABDZEZACDZEZBCDZEZFZAEZBEZGZUDCEZGZUEUGGZFABCHZEUDUEUGHRUFTUHUBUIABIACIBC
 IJQSUAKUCUJQSUALABCMNUDUEUGOP $.
 cad11 $p |- ( ( ph /\ ps ) -> cadd ( ph , ps , ch ) ) $=
 ( wa wxo wo wcad orc df-cad sylibr ) ABDZKCABEDZFABCGKLHABCIJ $.
 cad1 $p |- ( ch -> ( cadd ( ph , ps , ch ) <-> ( ph \/ ps ) ) ) $=
 ( wcad wo wa w3a cadan 3anass bitri olc jca biantrud bitr4id ) CABCDZABEZAC
 EZBCEZFZFZPOPQRGTABCHPQRIJCSPCQRCAKCBKLMN $.
 cad0 $p |- ( -. ch -> ( cadd ( ph , ps , ch ) <-> ( ph /\ ps ) ) ) $=
 ( wn wcad wa wxo wo df-cad idd pm2.21 adantrd jaod biimtrid cad11 impbid1 )
 CDZABCEZABFZRSCABGZFZHQSABCIQSSUAQSJQCSTCSKLMNABCOP $.
 cadifp $p |-
 ( cadd ( ph , ps , ch ) <-> if- ( ch , ( ph \/ ps ) , ( ph /\ ps ) ) ) $=
 ( wcad wo wa cad1 cad0 casesifp ) CABCDABEABFABCGABCHI $.
 cadtru $p |- cadd ( T. , T. , ph ) $=
 ( wtru wcad tru cad11 mp2an ) BBBBACDDBBAEF $.
 minimp $p |- ( ph ->
 ( ( ps -> ch ) -> ( ( ( th -> ps ) -> ( ch -> ta ) ) -> ( ps -> ta ) ) ) ) $=
 ( wi jarr a2d com12 a1i ) BCFZDBFCEFZFZBEFZFFAMKNMBCEDBLGHIJ $.
 $( (New usage is discouraged.) $) 
 minimp-syllsimp $p |- ( ( ( ph -> ps ) -> ch ) -> ( ps -> ch ) ) $=
 ( wi minimp ax-mp mp2 mp2b ) ABDZIDZJJDJDDZICDZDZLDZILCDZDZLBCDZDZJLIDZJDJD
 DZKDZITDZMDTLDDZNTIIIIETTTDZUDUDDUDDDDZUAUCDTTTTTEUETKILEFMMMDZUFUFDUFDDDZM
 TDUCNDMMMMMEMIILIEUGMTUBLEGHIKDZINDSNODDZPDDZNPDZIIIIIEUHINLOENNNDZULULDULD
 DDZNUIDUJUKDNNNNNENLIKCEUMNUIIPEGHLLLDZUNUNDUNDDDZLPDBLDPQDDZRDDZPRDZLLLLLE
 UOLPBQEPPPDZUSUSDUSDDDZPUPDUQURDPPPPPEPBLACEUTPUPLREGHH $.
 $( (New usage is discouraged.) $) 
 minimp-ax1 $p |- ( ph -> ( ps -> ph ) ) $=
 ( wi minimp-syllsimp ax-mp ) ABCZACBACZCAGCABADFAGDE $.
 $( (New usage is discouraged.) $) 
 minimp-ax2c $p |- ( ( ph -> ps ) ->
 ( ( ph -> ( ps -> ch ) ) -> ( ph -> ch ) ) ) $=
 ( wi minimp ax-mp mp2 minimp-syllsimp ) ABDZAADZJJDJDDZADZBCDZDZACDZDZDZPAM
 DZODZDZISDZAKDZQAAAAAEUBABKCEFRRDZPDSDZTRUCUCUCDUCDDDZRNDZUDRRRRRELLDZRDNDZ
 UFLUGUGUGDUGDDDZLADZUHLLLLLEZLKDZUBLDLDZUJLAAAAEKKKDZUNUNDUNDDDZUNUMKKKKKEK
 AAAAEUOKKAAEGUIULUMUJDDUKUILKUBAEFGUILALMEGUGRNHFUERNROEGUCPSHFSQDZIIDZTDUA
 DZTUADZDZDQUSDZDZUTVAQQQDZVCVCDVCDDDZQURDZVBQQQQQEIUQUQUQDUQDDDZVEIIIIIEVFI
 PISEFVDQURSUSEGUQTUAHUPUTVAHGG $.
 $( (New usage is discouraged.) $) 
 minimp-ax2 $p |- ( ( ph -> ( ps -> ch ) ) ->
 ( ( ph -> ps ) -> ( ph -> ch ) ) ) $=
 ( wi minimp-ax2c minimp-syllsimp ax-mp mp2 ) ABDZABCDDZACDZDDZJLIKDZDZDZJMD
 ZABCEIJDNDOIJKEIJNFGJLDOPDZDLQDJLMEJLQFGH $.
 $( (New usage is discouraged.) $) 
 minimp-pm2.43 $p |- ( ( ph -> ( ph -> ps ) ) -> ( ph -> ps ) ) $=
 ( wi minimp-ax2 minimp-ax1 ax-mp mp2 ) AABCZCZAACZHCCIJCZIHCAABDAHACCKAHEAH
 ADFIJHDG $.
 $( (New usage is discouraged.) $) 
 impsingle $p |- ( ( ( ph -> ps ) -> ch )
 -> ( ( ch -> ph ) -> ( th -> ph ) ) ) $=
 ( wi imim1 peirce a1d syl6 ) ABEZCECAEJAEZDAEJCAFKADABGHI $.
 $( (New usage is discouraged.) $) 
 impsingle-step4 $p |- ( ( ( ph -> ps ) -> ph ) -> ( ch -> ph ) ) $=
 ( wta wet wze wsi wth wi impsingle ax-mp ) DEIFIFDIGDIIIZABIZAICAIIZDEFGJAH
 IZMIZNIZLNIZAHMCJNMIPIZQRIMMINISABMCJMMNOJKNMPLJKKK $.
 $( (New usage is discouraged.) $) 
 impsingle-step8 $p |- ( ( ( ph -> ps ) -> ch ) -> ( ps -> ch ) ) $=
 ( wta wet wze wsi wth wi impsingle ax-mp ) DEIFIFDIGDIIIZABIZCIZBCIZIZDEFGJ
 ZCHIZMIZPIZLPIZCHMBJPMISIZTUAIMOIPIZUBOBIMIZUCLUDQBHIZOIZUDIZLUDIZBHOAJUDOI
 UFIZUGUHIOOIUDIUIBCOAJOOUDUEJKUDOUFLJKKKOBMNJKMOPRJKPMSLJKKK $.
 $( (New usage is discouraged.) $) 
 impsingle-ax1 $p |- ( ph -> ( ps -> ph ) ) $=
 ( wch wi impsingle-step8 ax-mp ) CBDZADBADZDAHDCBAEGAHEF $.
 $( (New usage is discouraged.) $) 
 impsingle-step15 $p |- ( ( ( ph -> ps ) -> ( ch -> th ) )
 -> ( ( ph -> th ) -> ( ch -> th ) ) ) $=
 ( wla wta wsi wrh wmu wet wze wi impsingle impsingle-step8 ax-mp ) DELZALZA
 DLZCDLZLZLZABLZSLZTLZDEACMFGLHLHFLIFLLLZUAUDLZFGHIMTJLZQLZUFLZUEUFLZTJQUCMU
 FQLUHLZUIUJLQUDLUFLZUKUDALQLZULUBUDLZUMSKLZUBLUDLUNSKUBRMUOUBUDNOABUDPMOUDA
 QUAMOQUDUFUGMOUFQUHUEMOOOO $.
 $( (New usage is discouraged.) $) 
 impsingle-step18 $p |- ( ( ( ( ph -> ps ) -> ( ch -> ps ) )
 -> ( ( ( ps -> th ) -> ph ) -> ta ) )
 -> ( et -> ( ( ( ps -> th ) -> ph ) -> ta ) ) ) $=
 ( wrh wi impsingle impsingle-step8 ax-mp impsingle-step15 ) BDHAHZEHZCBHZHZ
 ABHZOHZHZRNHFNHHMRHZSBDACINSHZTSHOGHZNHSHUAOGNQIUBNSJKMEPRLKKNORFIK $.
 $( (New usage is discouraged.) $) 
 impsingle-step19 $p |- ( ( ( ( ph -> ps ) -> ch ) -> ( th -> ps ) )
 -> ( ( ( ps -> ch ) -> th ) -> ( ph -> ps ) ) ) $=
 ( wta wet wze wsi wrh wmu wi impsingle-step18 ax-mp ) EFKGFKKFHKEKIKZKJNKKZ
 ABKZCKDBKZKZBCKDKZPKZKZEFGHIJLQPKTKUAKOUAKDBACPRLQPSCTOLMM $.
 $( (New usage is discouraged.) $) 
 impsingle-step20 $p |- ( ( ( ( ph -> ps ) -> ps ) -> ( ch -> ps ) )
 -> ( ( ( ps -> th ) -> ph ) -> ( ch -> ps ) ) ) $=
 ( wta wze wsi wrh wet wi impsingle-step19 impsingle impsingle-step8 ax-mp )
 CBJZDJZABJZJZBDJAJZOJZJZQBJZOJZTJZCBDAKEFJGJGEJHEJJJZUAUDJZEFGHLTIJZRJZUFJZ
 UEUFJZTIRUCLUFRJUHJZUIUJJRUDJUFJZUKUDQJRJZULUBUDJZUMOEJZUBJUDJUNOEUBSLUOUBU
 DMNQBUDPLNUDQRUALNRUDUFUGLNUFRUHUELNNNN $.
 $( (New usage is discouraged.) $) 
 impsingle-step21 $p |- ( ( ( ( ph -> ps ) -> ch ) -> ch )
 -> ( ( ch -> ps ) -> ( ph -> ps ) ) ) $=
 ( wi impsingle-step15 impsingle-step20 ax-mp ) CABDZDHDCBDZHDZDHCDCDJDCHABE
 CHICFG $.
 $( (New usage is discouraged.) $) 
 impsingle-step22 $p |- ( ph -> ph ) $=
 ( wth wmu wla wps wi impsingle-step4 impsingle ax-mp ) BCFBFDBFFZAAFZBCDGAE
 FZAFZKFZJKFZAEAGKAFMFNOFAALGKAMJHIII $.
 $( (New usage is discouraged.) $) 
 impsingle-step25 $p |- ( ( ph -> ps )
 -> ( ( ( ph -> ch ) -> ps ) -> ps ) ) $=
 ( wth wi impsingle-step22 impsingle-step20 impsingle-step8 impsingle-step15
 ax-mp ) ACEZKBEZBEZEZABEMEBDEZKEMEZNMMEPMFKBLDGJOKMHJACLBIJ $.
 $( (New usage is discouraged.) $) 
 impsingle-imim1 $p |- ( ( ph -> ps )
 -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( wi impsingle-step21 impsingle-step25 ax-mp ) ACDZBDBDZBCDHDZDZABDZJDZACBE
 MIDIDZKMDLIDNABCFLIJFGLJIEGG $.
 $( (New usage is discouraged.) $) 
 impsingle-peirce $p |- ( ( ( ph -> ps ) -> ph ) -> ph ) $=
 ( wi impsingle-step22 impsingle-step25 ax-mp ) AACABCACACADAABEF $.
 $( (New usage is discouraged.) $) 
 tarski-bernays-ax2 $p |- ( ( ph -> ( ps -> ch ) )
 -> ( ( ph -> ps ) -> ( ph -> ch ) ) ) $=
 ( wi peirce ax-1 ax-mp imim1 ) ABDZABCDZDZACDZDZDZKILDZDZJLDZMDZNKQLDZDZRJC
 DZLDZSDZTQUBLDZDZUCLCDZUADZUDDZUEUBUFLDZDZUDDZUHUILDZUDDZUDDZUKUMUNDZUNUMUL
 DZUOULUPLCEULUMFGUMULUDHGUNUDDUNDZUNDZUOUNDZUNUDEUOUQDURUSDUMUNUDHUOUQUNHGG
 GUJUMDUNUKDUBUILHUJUMUDHGGUGUJDUKUHDUFUALHUGUJUDHGGQUGDUHUEDJLCHQUGUDHGGUBU
 DLDZDZUEUCDZUDUBDZUTDZVAUDUTDZUTDZVDUTLDUTDZUTDZVFUTLEVEVGDVHVFDUDUTLHVEVGU
 THGGVCVEDVFVDDUDUBLHVCVEUTHGGUBVCDVDVADUBUDFUBVCUTHGGUTSDZUCDZVBDZVAVBDZUEV
 IDVKQUDLHUEVIUCHGVAVJDVKVLDUBUTSHVAVJVBHGGGGKUBDUCTDAJCHKUBSHGGQSLDZDZTRDZS
 QDZVMDZVNSVMDZVMDZVQVMLDVMDZVMDZVSVMLEVRVTDWAVSDSVMLHVRVTVMHGGVPVRDVSVQDSQL
 HVPVRVMHGGQVPDVQVNDQSFQVPVMHGGVMMDZRDZVODZVNVODZTWBDWDKSLHTWBRHGVNWCDWDWEDQ
 VMMHVNWCVOHGGGGIQDRNDABCHIQMHGGKMLDZDZNPDZMKDZWFDZWGMWFDZWFDZWJWFLDWFDZWFDZ
 WLWFLEWKWMDWNWLDMWFLHWKWMWFHGGWIWKDWLWJDMKLHWIWKWFHGGKWIDWJWGDKMFKWIWFHGGWF
 ODZPDZWHDZWGWHDZNWODWQIMLHNWOPHGWGWPDWQWRDKWFOHWGWPWHHGGGG $.
 meredith $p |- ( ( ( ( ( ph -> ps ) -> ( -. ch -> -. th ) ) -> ch ) ->
 ta ) -> ( ( ta -> ph ) -> ( th -> ph ) ) ) $=
 ( wi wn pm2.21 con4 imim12i com13 con1d com12 a1d ax-1 imim1d ja ) ABFZCGDG
 FZFZCFZEEAFZDAFZFUAGZUCUBDUDADAUATAGZDCUERSDCFABHCDIJKLMNEDEAEDOPQ $.
 $( (New usage is discouraged.) $) 
 merlem1 $p |- ( ( ( ch -> ( -. ph -> ps ) ) -> ta ) -> ( ph -> ta ) ) $=
 ( wn wi meredith ax-mp ) DAEZFIBFZEZIFFZJFCJFZFZMDFADFFJDECEFZEKEFZFOFDFLFN
 IBOKDGJPDCLGHDIJAMGH $.
 $( (New usage is discouraged.) $) 
 merlem2 $p |- ( ( ( ph -> ph ) -> ch ) -> ( th -> ch ) ) $=
 ( wi wn merlem1 meredith ax-mp ) BBDZAECEZDDADAADZDKBDCBDDAJIAFBBACKGH $.
 $( (New usage is discouraged.) $) 
 merlem3 $p |- ( ( ( ps -> ch ) -> ph ) -> ( ch -> ph ) ) $=
 ( wi wn merlem2 ax-mp meredith ) AADZCEZJDZDZCDBCDZDZMADCADZDOBEZPDDBDZLDZN
 KKDLDRJKIFKLQFGCABBLHGAACCMHG $.
 $( (New usage is discouraged.) $) 
 merlem4 $p |- ( ta -> ( ( ta -> ph ) -> ( th -> ph ) ) ) $=
 ( wi wn meredith merlem3 ax-mp ) AADBEZIDDBDZCDCADBADDZDCKDAABBCFKJCGH $.
 $( (New usage is discouraged.) $) 
 merlem5 $p |- ( ( ph -> ps ) -> ( -. -. ph -> ps ) ) $=
 ( wi wn meredith merlem1 merlem4 ax-mp ) BBCZBDZJCCBCBCIICCZABCZADZDZBCCZBB
 BBBEIJNDCCBCZACZOCZKOCZBBBNAEOKDZCMTCCZACQCZRSCUAUBMBLTFAPUAGHOTAKQEHHH $.
 $( (New usage is discouraged.) $) 
 merlem6 $p |- ( ch -> ( ( ( ps -> ch ) -> ph ) -> ( th -> ph ) ) ) $=
 ( wi merlem4 merlem3 ax-mp ) BCEZIAEDAEEZECJEADIFJBCGH $.
 $( (New usage is discouraged.) $) 
 merlem7 $p |- ( ph -> ( ( ( ps -> ch ) -> th ) -> ( ( ( ch -> ta ) ->
 ( -. th -> -. ps ) ) -> th ) ) ) $=
 ( wi wn merlem4 merlem6 meredith ax-mp ) BCFZLDFZCEFDGBGFFZDFZFZFZAPFZDNLHP
 AGZFCGZSFFZCFLFZQRFOUAFUBSMOTICEDBUAJKPSCALJKK $.
 $( (New usage is discouraged.) $) 
 merlem8 $p |- ( ( ( ps -> ch ) -> th ) -> ( ( ( ch -> ta ) ->
 ( -. th -> -. ps ) ) -> th ) ) $=
 ( wph wi wn meredith merlem7 ax-mp ) EEFZEGZLFFEFEFKKFFZABFCFBDFCGAGFFCFFEE
 EEEHMABCDIJ $.
 $( (New usage is discouraged.) $) 
 merlem9 $p |- ( ( ( ph -> ps ) -> ( ch -> ( th -> ( ps -> ta ) ) ) ) ->
 ( et -> ( ch -> ( th -> ( ps -> ta ) ) ) ) ) $=
 ( wi wn merlem6 merlem8 ax-mp meredith ) CDBEGZGZGZFHZGBHZPGGZBGABGZGZSOGFO
 GGMRHDHGZHAHGZGUAGRGZTNRGUCPCNQIDMRUBJKBEUAARLKOPBFSLK $.
 $( (New usage is discouraged.) $) 
 merlem10 $p |- ( ( ph -> ( ph -> ps ) ) -> ( th -> ( ph -> ps ) ) ) $=
 ( wi wn meredith merlem9 ax-mp ) AADZAEZJDDADADIIDDZAABDZDZCLDDZAAAAAFLADJC
 EDDADZADNDKNDLAACAFOAMCBKGHH $.
 $( (New usage is discouraged.) $) 
 merlem11 $p |- ( ( ph -> ( ph -> ps ) ) -> ( ph -> ps ) ) $=
 ( wi wn meredith merlem10 ax-mp ) AACZADZICCACACHHCCZAABCZCZKCZAAAAAELMCJMC
 ABLFLKJFGG $.
 $( (New usage is discouraged.) $) 
 merlem12 $p |- ( ( ( th -> ( -. -. ch -> ch ) ) -> ph ) -> ph ) $=
 ( wn wi merlem5 merlem2 ax-mp merlem4 merlem11 ) CBDDBEZEZAEZMAEZEZNLOBBEKE
 LBBFBKCGHAMLIHMAJH $.
 $( (New usage is discouraged.) $) 
 merlem13 $p |- ( ( ph -> ps ) ->
 ( ( ( th -> ( -. -. ch -> ch ) ) -> -. -. ph ) -> ps ) ) $=
 ( wi wn merlem12 merlem5 ax-mp merlem6 meredith merlem11 ) BBEZAFZDCFFCEEZN
 FZEZFZEZEAEZAEZABEQBEETUAEZUASUBOREZREZSRCDGRBEZRFPEZEREUCEZUDSEUFUGQPEUFPC
 DGQPHIRUEUFOJIRBRNUCKIIAMSTJITALIBBAQAKI $.
 $( (New usage is discouraged.) $) 
 luk-1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( wi wn meredith merlem13 ax-mp ) CCDZAEZEZEJDDKDBDZBCDACDDZDZABDZMDZCCKABF
 MADZOEZEZERDDSDLDZNPDOLDTABJIGOLRQGHMASOLFHH $.
 $( (New usage is discouraged.) $) 
 luk-2 $p |- ( ( -. ph -> ph ) -> ph ) $=
 ( wn wi merlem5 merlem4 ax-mp merlem11 meredith ) ABZACZJACZCZKAJBZCIBMCCZI
 CZICZLOPCZPNQAMDIONEFOIGFAMIJIHFJAGF $.
 $( (New usage is discouraged.) $) 
 luk-3 $p |- ( ph -> ( -. ph -> ps ) ) $=
 ( wn wi merlem11 merlem1 ax-mp ) ACZHBDZDIDAIDHBEABHIFG $.
 ${
 luklem1.1 $e |- ( ph -> ps ) $.
 luklem1.2 $e |- ( ps -> ch ) $.
 $( (New usage is discouraged.) $) 
 luklem1 $p |- ( ph -> ch ) $=
 ( wi luk-1 ax-mp ) BCFZACFZEABFIJFDABCGHH $.
 $}
 $( (New usage is discouraged.) $) 
 luklem2 $p |- ( ( ph -> -. ps ) ->
 ( ( ( ph -> ch ) -> th ) -> ( ps -> th ) ) ) $=
 ( wn wi luk-1 luk-3 ax-mp luklem1 ) ABEZFZBACFZFZMDFBDFFLKCFZMFZNAKCGBOFPNF
 BCHBOMGIJBMDGJ $.
 $( (New usage is discouraged.) $) 
 luklem3 $p |- ( ph -> ( ( ( -. ph -> ps ) -> ch ) -> ( th -> ch ) ) ) $=
 ( wn wi luk-3 luklem2 luklem1 ) AAEZDEZFJBFCFDCFFAKGJDBCHI $.
 $( (New usage is discouraged.) $) 
 luklem4 $p |- ( ( ( ( -. ph -> ph ) -> ph ) -> ps ) -> ps ) $=
 ( wn wi luk-2 luklem3 ax-mp luk-1 luklem1 ) ACADADZBDZBCZBDZBLJDZKMDJCJDJDZ
 NJEJONDAEJJJLFGGLJBHGBEI $.
 $( (New usage is discouraged.) $) 
 luklem5 $p |- ( ph -> ( ps -> ph ) ) $=
 ( wn wi luklem3 luklem4 luklem1 ) AACADADBADZDHAAABEAHFG $.
 $( (New usage is discouraged.) $) 
 luklem6 $p |- ( ( ph -> ( ph -> ps ) ) -> ( ph -> ps ) ) $=
 ( wi luk-1 wn luklem5 luklem2 luklem4 luklem1 ax-mp ) AABCZCKBCZKCZKAKBDKEZ
 KCZKCMKCZCZPMOCZQNLCRNBEZNCZLNSFTSBCBCLCLSKBBGBLHIINLKDJMOKDJKPHJI $.
 $( (New usage is discouraged.) $) 
 luklem7 $p |- ( ( ph -> ( ps -> ch ) ) -> ( ps -> ( ph -> ch ) ) ) $=
 ( wi luk-1 luklem5 luklem1 luklem6 ax-mp ) ABCDZDJCDZACDZDZBLDZAJCEBKDMNDBJ
 KDZKBJBDOBJFJBCEGJCHGBKLEIG $.
 $( (New usage is discouraged.) $) 
 luklem8 $p |- ( ( ph -> ps ) -> ( ( ch -> ph ) -> ( ch -> ps ) ) ) $=
 ( wi luk-1 luklem7 ax-mp ) CADZABDZCBDZDDIHJDDCABEHIJFG $.
 $( (New usage is discouraged.) $) 
 ax1 $p |- ( ph -> ( ps -> ph ) ) $=
 ( luklem5 ) ABC $.
 $( (New usage is discouraged.) $) 
 ax2 $p |- ( ( ph -> ( ps -> ch ) ) -> ( ( ph -> ps ) -> ( ph -> ch ) ) ) $=
 ( wi luklem7 luklem8 luklem6 ax-mp luklem1 ) ABCDDBACDZDZABDZJDZABCEKLAJDZD
 ZMBJAFNJDOMDACGNJLFHII $.
 $( (New usage is discouraged.) $) 
 ax3 $p |- ( ( -. ph -> -. ps ) -> ( ps -> ph ) ) $=
 ( wn wi luklem2 luklem4 luklem1 ) ACZBCDHADADBADZDIHBAAEAIFG $.
 mend-3 $p |- ( ( -. ps -> -. ph ) -> ( ( -. ps -> ph ) -> ps ) ) $=
 ( wn wi pm2.65 notnotr syl6com ) BCZADHACDHCBHAEBFG $.
 $( (New usage is discouraged.) $) 
 mend-3OLD $p |- ( ( -. ph -> -. ps ) -> ( ( -. ph -> ps ) -> ph ) ) $=
 ( wn wi wo pm4.64 pm4.66 pm2.64 com12 sylbi biimtrid ) ACZBDABEZLBCZDZAABFO
 ANEZMADABGMPAABHIJK $.
 $( (New usage is discouraged.) $) 
 mend-ax3 $p |- ( ( -. ph -> -. ps ) -> ( ps -> ph ) ) $=
 ( wn wi ax-1 mend-3 syl5 ) BACZBDHBCDABHEBAFG $.
 $( (New usage is discouraged.) $) 
 mend-ax3OLD $p |- ( ( -. ph -> -. ps ) -> ( ps -> ph ) ) $=
 ( wn wi mend-3OLD jarr syl ) ACZBCDHBDADBADABEHBAFG $.
 $( (New usage is discouraged.) $) 
 nic-dfim $p |- ( ( ( ph -/\ ( ps -/\ ps ) ) -/\ ( ph -> ps ) ) -/\
 ( ( ( ph -/\ ( ps -/\ ps ) ) -/\ ( ph -/\ ( ps -/\ ps ) ) )
 -/\ ( ( ph -> ps ) -/\ ( ph -> ps ) ) ) ) $=
 ( wnan wi wb nanim bicomi nanbi mpbi ) ABBCCZABDZEJKCJJCKKCCCKJABFGJKHI $.
 $( (New usage is discouraged.) $) 
 nic-dfneg $p |- ( ( ( ph -/\ ph ) -/\ -. ph ) -/\
 ( ( ( ph -/\ ph ) -/\ ( ph -/\ ph ) ) -/\ ( -. ph -/\ -. ph ) ) ) $=
 ( wnan wn wb nannot bicomi nanbi mpbi ) AABZACZDIJBIIBJJBBBJIAEFIJGH $.
 ${
 nic-jmin $e |- ph $.
 nic-jmaj $e |- ( ph -/\ ( ch -/\ ps ) ) $.
 $( (New usage is discouraged.) $) 
 nic-mp $p |- ps $=
 ( wnan wa wi nannan mpbi simprd ax-mp ) ABDACBACBFFACBGHEACBIJKL $.
 $( (New usage is discouraged.) $) 
 nic-mpALT $p |- ps $=
 ( wa wi wn wnan df-nan anbi2i xchbinx mpbi iman mpbir simprd ax-mp ) ABDA
 CBACBFZGARHZFZHZACBIZIZUAEUCAUBFTAUBJUBSACBJKLMARNOPQ $.
 $}
 $( (New usage is discouraged.) $) 
 nic-ax $p |- ( ( ph -/\ ( ch -/\ ps ) ) -/\ ( ( ta -/\ ( ta -/\ ta ) ) -/\
 ( ( th -/\ ch ) -/\ ( ( ph -/\ th ) -/\ ( ph -/\ th ) ) ) ) ) $=
 ( wnan wa wi nannan biimpi simpl imim2i wn imnan df-nan bitr4i imim2d con2b
 con3 mpbir 3bitr4ri imbitrrdi biimtrrid nanim sylib 3syl pm4.24 jctil ) ACB
 FFZEEEFFZDCFZADFZULFFZFFUIUJUMGHUIUMUJUIACBGZHZACHZUMUIUOACBIJUNCACBKLUPUKU
 LHUMUKDCMZHZUPULURDCGMUKDCNDCOPUPURDAMZHZULUPUQUSDACSQADMHADGMUTULADNDARADO
 UAUBUCUKULUDUEUFUJEEEGZHEVAEUGJEEEITUHUIUJUMIT $.
 $( (New usage is discouraged.) $) 
 nic-axALT $p |- ( ( ph -/\ ( ch -/\ ps ) ) -/\ ( ( ta -/\ ( ta -/\ ta ) )
 -/\ ( ( th -/\ ch ) -/\ ( ( ph -/\ th ) -/\ ( ph -/\ th ) ) ) ) ) $=
 ( wnan wa wn anidm df-nan anbi2i notbii iman 3bitr4i bitr4i xchbinx anbi12i
 wi imnan mpbir simpl imim2i con3 imim2d biimpri jctil con2b bitr3i 3bitri
 syl ) ACBFZFZEEEFZFZDCFZADFZUPFZFZFZFULUSGZHZVAACBGZRZEEEGZRZDCHZRZDAHZRZRZ
 GZRZVCVJVEVCACRZVJVBCACBUAUBVMVFVHDACUCUDUJVDEEIUEUFVAVCVKHZGZHVLUTVOULVCUS
 VNAUKGZHAVBHZGZHULVCVPVRUKVQACBJKLAUKJAVBMNUSUNURGVKUNURJUNVEURVJEUMGZHEVDH
 ZGZHUNVEVSWAUMVTEEEJKLEUMJEVDMNUOUQGZHVGVIHZGZHURVJWBWDUOVGUQWCUODCGHVGDCJD
 CSOUQUPUPGZVIUPUPJWEUPADGHZVIUPIADJWFADHRVIADSADUGUHUIPQLUOUQJVGVIMNQPQLVCV
 KMOTULUSJT $.
 ${
 nic-imp.1 $e |- ( ph -/\ ( ch -/\ ps ) ) $.
 $( (New usage is discouraged.) $) 
 nic-imp $p |- ( ( th -/\ ch ) -/\ ( ( ph -/\ th ) -/\ ( ph -/\ th ) ) ) $=
 ( wta wnan nic-ax nic-mp ) ACBGGDCGADGZJGGFFFGGEABCDFHI $.
 $}
 $( (New usage is discouraged.) $) 
 nic-idlem1 $p |- ( ( th -/\ ( ta -/\ ( ta -/\ ta ) ) ) -/\
 ( ( ( ph -/\ ( ch -/\ ps ) ) -/\ th ) -/\
 ( ( ph -/\ ( ch -/\ ps ) ) -/\ th ) ) ) $=
 ( wnan nic-ax nic-imp ) ACBFFACFAAFZIFFEEEFFDABCAEGH $.
 ${
 nic-idlem2.1 $e |- ( et -/\ ( ( ph -/\ ( ch -/\ ps ) ) -/\ th ) ) $.
 $( (New usage is discouraged.) $) 
 nic-idlem2 $p |- ( ( th -/\ ( ta -/\ ( ta -/\ ta ) ) ) -/\ et ) $=
 ( wnan nic-ax nic-imp nic-mp ) FACBHHZDHZHDEEEHHZHZFHZPGOMMFLACHAAHZQHHND
 ABCAEIJJK $.
 $}
 $( (New usage is discouraged.) $) 
 nic-id $p |- ( ta -/\ ( ta -/\ ta ) ) $=
 ( wph wps wch wth wnan nic-ax nic-idlem2 nic-idlem1 nic-mp ) BCFZCBFZLFFZDD
 DFZFZFZCCCFFZFAAAFFZOEEEMDQCCCBEGHMNDPCORFKLLOAIHJ $.
 $( (New usage is discouraged.) $) 
 nic-swap $p |- ( ( th -/\ ph ) -/\ ( ( ph -/\ th ) -/\ ( ph -/\ th ) ) ) $=
 ( wta wnan nic-id nic-ax nic-mp ) AAADDBADABDZHDDCCCDDAEAAABCFG $.
 ${
 nic-isw1.1 $e |- ( th -/\ ph ) $.
 $( (New usage is discouraged.) $) 
 nic-isw1 $p |- ( ph -/\ th ) $=
 ( wnan nic-swap nic-mp ) BADABDZGCABEF $.
 $}
 ${
 nic-isw2.1 $e |- ( ps -/\ ( th -/\ ph ) ) $.
 $( (New usage is discouraged.) $) 
 nic-isw2 $p |- ( ps -/\ ( ph -/\ th ) ) $=
 ( wnan nic-swap nic-imp nic-mp nic-isw1 ) BACEZBCAEZEJBEZLDJKKBCAFGHI $.
 $}
 ${
 nic-iimp1.1 $e |- ( ph -/\ ( ch -/\ ps ) ) $.
 nic-iimp1.2 $e |- ( th -/\ ch ) $.
 $( (New usage is discouraged.) $) 
 nic-iimp1 $p |- ( th -/\ ph ) $=
 ( wnan nic-imp nic-mp nic-isw1 ) DADCGADGZKFABCDEHIJ $.
 $}
 ${
 nic-iimp2.1 $e |- ( ( ph -/\ ps ) -/\ ( ch -/\ ch ) ) $.
 nic-iimp2.2 $e |- ( th -/\ ph ) $.
 $( (New usage is discouraged.) $) 
 nic-iimp2 $p |- ( th -/\ ( ch -/\ ch ) ) $=
 ( wnan nic-isw1 nic-iimp1 ) CCGZBADJABGEHFI $.
 $}
 ${
 nic-idel.1 $e |- ( ph -/\ ( ch -/\ ps ) ) $.
 $( (New usage is discouraged.) $) 
 nic-idel $p |- ( ph -/\ ( ch -/\ ch ) ) $=
 ( wnan nic-id nic-isw1 nic-imp nic-mp ) CCEZCEAJEZKJCCFGABCJDHI $.
 $}
 ${
 nic-ich.1 $e |- ( ph -/\ ( ps -/\ ps ) ) $.
 nic-ich.2 $e |- ( ps -/\ ( ch -/\ ch ) ) $.
 $( (New usage is discouraged.) $) 
 nic-ich $p |- ( ph -/\ ( ch -/\ ch ) ) $=
 ( wnan nic-isw1 nic-imp nic-mp ) CCFZBFAJFZKJBEGABBJDHI $.
 $}
 ${
 nic-idbl.1 $e |- ( ph -/\ ( ps -/\ ps ) ) $.
 $( (New usage is discouraged.) $) 
 nic-idbl $p |- ( ( ps -/\ ps ) -/\ ( ( ph -/\ ph ) -/\ ( ph -/\ ph ) ) ) $=
 ( wnan nic-imp nic-ich ) BBDABDAADABBBCEABBACEF $.
 $}
 $( (New usage is discouraged.) $) 
 nic-bijust $p |- ( ( ta -/\ ta ) -/\ ( ( ta -/\ ta ) -/\ ( ta -/\ ta ) ) ) $=
 ( nic-swap ) AAB $.
 ${
 nic-bi1.1 $e |- ( ( ph -/\ ps ) -/\ ( ( ph -/\ ph )
 -/\ ( ps -/\ ps ) ) ) $.
 $( (New usage is discouraged.) $) 
 nic-bi1 $p |- ( ph -/\ ( ps -/\ ps ) ) $=
 ( wnan nic-id nic-iimp1 nic-isw2 nic-idel ) AABBAAABDBBDAADACAEFGH $.
 $}
 ${
 nic-bi2.1 $e |- ( ( ph -/\ ps ) -/\ ( ( ph -/\ ph )
 -/\ ( ps -/\ ps ) ) ) $.
 $( (New usage is discouraged.) $) 
 nic-bi2 $p |- ( ps -/\ ( ph -/\ ph ) ) $=
 ( wnan nic-isw2 nic-id nic-iimp1 nic-idel ) BBAABDZAADZBBDZBKIJCEBFGH $.
 $}
 ${
 nic-smin $e |- ph $.
 nic-smaj $e |- ( ph -> ps ) $.
 $( (New usage is discouraged.) $) 
 nic-stdmp $p |- ps $=
 ( wi wnan nic-dfim nic-bi2 nic-mp ) ABBCABEZABBFFZKDKJABGHII $.
 $}
 $( (New usage is discouraged.) $) 
 nic-luk1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( wta wi nic-dfim nic-bi2 nic-ax nic-isw2 nic-idel nic-bi1 nic-idbl nic-imp
 wnan nic-swap nic-ich nic-mp ) ABEZBCEZACEZEZUANNZRUAEZUCRABBNNZUAUDRABFGUD
 STTNZNZUAUDCCNZBNZAUGNZUINZNZUFUDDDDNNZUKUKUDULABBUGDHIJUKUEUHNUFUEUJUJUHUI
 TUITACFKLMSUHUHUESBUGNZUHUMSBCFGUGBOPMPPUFUASTFKPPUBUCRUAFKQ $.
 $( (New usage is discouraged.) $) 
 nic-luk2 $p |- ( ( -. ph -> ph ) -> ph ) $=
 ( wn wi wnan nic-dfim nic-bi2 nic-dfneg nic-iimp1 nic-isw2 nic-isw1 nic-bi1
 nic-id nic-mp ) ABZACZAADZDZOACZROPONPDZSPSONAEFNPPPNDNNDPPDPAGPLHIHJQROAEK
 M $.
 $( (New usage is discouraged.) $) 
 nic-luk3 $p |- ( ph -> ( -. ph -> ps ) ) $=
 ( wnan nic-dfim nic-bi1 nic-dfneg nic-bi2 nic-id nic-iimp1 nic-iimp2 nic-mp
 wn wi ) AALZBMZOCCZAOMZQNBBCZOANRCONBDENAACZSASNAFGAHIJPQAODEK $.
 $( (New usage is discouraged.) $) 
 lukshef-ax1 $p |- ( ( ph -/\ ( ch -/\ ps ) ) -/\ ( ( th -/\ ( th -/\ th ) )
 -/\ ( ( th -/\ ch ) -/\ ( ( ph -/\ th ) -/\ ( ph -/\ th ) ) ) ) ) $=
 ( nic-ax ) ABCDDE $.
 $( (New usage is discouraged.) $) 
 lukshefth1 $p |- ( ( ( ( ta -/\ ps ) -/\ ( ( ph -/\ ta ) -/\ ( ph
 -/\ ta ) ) ) -/\ ( th -/\ ( th -/\ th ) ) ) -/\ ( ph -/\ ( ps
 -/\ ch ) ) ) $=
 ( wnan lukshef-ax1 nic-mp ) ABCFFZEEEFFZEBFAEFZKFFZFZFZLDDDFFZFZIFZQACBEGPM
 MFFZNQQFFIIIFFJODEFEDFZSFFZFFRLLLFFEEEDGJTOLGHPMMIGHH $.
 $( (New usage is discouraged.) $) 
 lukshefth2 $p |- ( ( ta -/\ th ) -/\ ( ( th -/\ ta ) -/\ ( th
 -/\ ta ) ) ) $=
 ( wps wch wph wnan lukshef-ax1 nic-mp lukshefth1 ) AAAFFZBAFABFZKFFBBBFFAJF
 ZCDEFFZAFZNFFZJBEFEBFZPFFZMJADFCAFZRFFZFFOJCEDAGMSJAGHQJFZEEEFFZFZOTFZUCEEE
 ABIOUAENFLEFZUDFFZFFUBUCUCFFTTTFFLNNEGOUEUATGHHHAAABGH $.
 $( (New usage is discouraged.) $) 
 renicax $p |- ( ( ph -/\ ( ch -/\ ps ) ) -/\ ( ( ta -/\ ( ta -/\ ta ) )
 -/\ ( ( th -/\ ch ) -/\ ( ( ph -/\ th ) -/\ ( ph -/\ th ) ) ) ) ) $=
 ( wnan lukshefth1 lukshefth2 nic-mp lukshef-ax1 ) EEEFFZDCFADFZLFFZFZACBFFZ
 FZONFZQOMKFZFZPPROFSSACBEDGORHINRRFFSPPFFOOOFFMKHNRROJIIONHI $.
 $( (New usage is discouraged.) $) 
 tbw-bijust $p |- ( ( ph <-> ps ) <->
 ( ( ( ph -> ps ) -> ( ( ps -> ph ) -> F. ) ) -> F. ) ) $=
 ( wb wi wn wfal dfbi1 pm2.21 imim2i falim impbii notbii ax-1 pm2.43i 3bitri
 id ja ) ABCABDZBADZEZDZERSFDZDZEZUCFDZABGUAUCUAUCTUBRSFHIUBTRSFTTPTJQIKLUDU
 EUCFHUEUDUCFUEUDDZUDUEMUFJQNKO $.
 $( (New usage is discouraged.) $) 
 tbw-negdf $p |- ( ( ( -. ph -> ( ph -> F. ) )
 -> ( ( ( ph -> F. ) -> -. ph ) -> F. ) ) -> F. ) $=
 ( wn wfal wi wb pm2.21 ax-1 falim ja pm2.43i impbii tbw-bijust mpbi ) ABZAC
 DZENODONDZCDDCDNOACFONACPNOGPHIJKNOLM $.
 $( (New usage is discouraged.) $) 
 tbw-ax1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( imim1 ) ABCD $.
 $( (New usage is discouraged.) $) 
 tbw-ax2 $p |- ( ph -> ( ps -> ph ) ) $=
 ( ax-1 ) ABC $.
 $( (New usage is discouraged.) $) 
 tbw-ax3 $p |- ( ( ( ph -> ps ) -> ph ) -> ph ) $=
 ( peirce ) ABC $.
 $( (New usage is discouraged.) $) 
 tbw-ax4 $p |- ( F. -> ph ) $=
 ( falim ) AB $.
 ${
 tbwsyl.1 $e |- ( ph -> ps ) $.
 tbwsyl.2 $e |- ( ps -> ch ) $.
 $( (New usage is discouraged.) $) 
 tbwsyl $p |- ( ph -> ch ) $=
 ( wi tbw-ax1 ax-mp ) BCFZACFZEABFIJFDABCGHH $.
 $}
 $( (New usage is discouraged.) $) 
 tbwlem1 $p |- ( ( ph -> ( ps -> ch ) ) -> ( ps -> ( ph -> ch ) ) ) $=
 ( wi tbw-ax1 tbw-ax2 tbwsyl tbw-ax3 ax-mp ) ABCDZDJCDZACDZDZBLDZAJCEBKDMNDB
 JKDZKBJBDOBJFJBCEGOKCDKDKJKCEKCHGGBKLEIG $.
 $( (New usage is discouraged.) $) 
 tbwlem2 $p |- ( ( ph -> ( ps -> F. ) ) -> ( ( ( ph -> ch ) -> th )
 -> ( ps -> th ) ) ) $=
 ( wfal wi tbw-ax1 tbw-ax4 tbwlem1 ax-mp tbwsyl ) ABEFZFZBACFZFZNDFBDFFMLCFZ
 NFZOALCGBPFZQOFLBCFZFZRECFZTCHLUASFFUATFBECGLUASIJJLBCIJBPNGJKBNDGK $.
 $( (New usage is discouraged.) $) 
 tbwlem3 $p |- ( ( ( ( ( ph -> F. ) -> ph ) -> ph ) -> ps ) -> ps ) $=
 ( wfal wi tbw-ax3 tbw-ax2 tbw-ax1 tbwsyl ax-mp ) ACDADADZBDZKBDZDZLJMACEJKJ
 DMJKFKJBGHIMLBDLDLKLBGLBEHI $.
 $( (New usage is discouraged.) $) 
 tbwlem4 $p |- ( ( ( ph -> F. ) -> ps ) -> ( ( ps -> F. ) -> ph ) ) $=
 ( wfal wi tbw-ax4 tbw-ax1 tbwlem1 ax-mp tbwlem2 tbwlem3 tbwsyl ) ACDZBDZLBC
 DZCDZDZNADZBODZMPDZNNDZRCCDZTCENUANDDUATDBCCFNUANGHHNBCGHMRPDDRSDLBOFMRPGHH
 PLADADQDQLNAAIAQJKK $.
 $( (New usage is discouraged.) $) 
 tbwlem5 $p |- ( ( ( ph -> ( ps -> F. ) ) -> F. ) -> ph ) $=
 ( wfal wi tbw-ax2 tbw-ax1 tbwsyl tbwlem1 ax-mp tbwlem4 ) ACDZABCDZDZDZMCDAD
 AKLDZDNABADOABEBACFGAKLHIAMJI $.
 $( (New usage is discouraged.) $) 
 re1luk1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( tbw-ax1 ) ABCD $.
 $( (New usage is discouraged.) $) 
 re1luk2 $p |- ( ( -. ph -> ph ) -> ph ) $=
 ( wn wi wfal tbw-negdf tbw-ax2 tbwlem4 ax-mp tbw-ax1 tbw-ax3 tbwsyl ) ABZAC
 ZADCZACZANLCZMOCLNCZPDCZCZDCZPAERSCTPCRQFPSGHHNLAIHADJK $.
 $( (New usage is discouraged.) $) 
 re1luk3 $p |- ( ph -> ( -. ph -> ps ) ) $=
 ( wfal wi wn tbw-ax4 tbw-ax1 tbwlem1 ax-mp tbw-negdf tbwlem5 tbwsyl ) AACDZ
 BDZAEZBDZMABDZDZANDCBDZRBFMSQDDSRDACBGMSQHIIMABHIOMDZNPDTMODZCDDCDTAJTUAKIO
 MBGIL $.
 $( (New usage is discouraged.) $) 
 merco1 $p |- ( ( ( ( ( ph -> ps ) -> ( ch -> F. ) ) -> th ) -> ta )
 -> ( ( ta -> ph ) -> ( ch -> ph ) ) ) $=
 ( wi wfal wn ax-1 falim ja imim2i imim1i meredith syl ) ABFZCGFZFZDFZEFPDHZ
 CHZFZFZDFZEFEAFCAFFUDSERUCDQUBPCGUBUATIUBJKLMMABDCENO $.
 $( (New usage is discouraged.) $) 
 merco1lem1 $p |- ( ph -> ( F. -> ch ) ) $=
 ( wfal wi merco1 ax-mp ) AACADZDZDZACBDZDZHGDZHDZIGCDACDZDZGDHDZMGNDZNDZGDO
 DPCAANGEGNAGOEFGCAGHEFHCDZNDZGDLDZMIDQSDHDTDUACAASHEGNHHTEFHCAGLEFFHJDZKDZI
 KDZJCDNDZGDHDZUCRJDUEDUFCAANJEGNAJUEEFJCAGHEFKCDICDZDZJDUBDZUCUDDJUGDSDKDUH
 DUICBISKEJUGHKUHEFKCIJUBEFFF $.
 $( (New usage is discouraged.) $) 
 retbwax4 $p |- ( F. -> ph ) $=
 ( wfal wi merco1lem1 ax-mp ) ABACZCZFAADGADE $.
 $( (New usage is discouraged.) $) 
 retbwax2 $p |- ( ph -> ( ps -> ph ) ) $=
 ( wi wfal merco1lem1 merco1 ax-mp ) AAAACZCZCZABACZCZDACZHCZICZJHACADCZCACZ
 MCOQAEHAAAMFGIPCPCDCNCOJCAHAPDFIPADNFGGMKCZLCZJLCZKACPCACZMCSUAAEKAAAMFGLBD
 CZCJDCZCDCRCSTCAKBUCDFLUBJDRFGGG $.
 $( (New usage is discouraged.) $) 
 merco1lem2 $p |- ( ( ( ph -> ps ) -> ch ) -> ( ( ( ps -> ta ) -> ( ph ->
 F. ) ) -> ch ) ) $=
 ( wi wfal retbwax2 merco1 ax-mp ) CAEZBDEAFEEZFEZEZBEABEZEZNCEKCEELMEOLJGBD
 AFMHICAKBNHI $.
 $( (New usage is discouraged.) $) 
 merco1lem3 $p |- ( ( ( ph -> ps ) -> ( ch -> F. ) ) -> ( ch -> ph ) ) $=
 ( wi wfal merco1lem2 retbwax2 ax-mp ) AAADZAEDDZIDZDZABDCEDDZCADZDZIEDJEDDZ
 LAAEAFKLDPLDKAGJILEFHHNEDMEDDZLODZCAEBFORDQRDOLGMNREFHHH $.
 $( (New usage is discouraged.) $) 
 merco1lem4 $p |- ( ( ( ph -> ps ) -> ch ) -> ( ps -> ch ) ) $=
 ( wi wfal merco1lem3 merco1 ax-mp ) CADZBEDZDZBDABDZDZLCDBCDDJAEDZDIEDZDKDM
 JNIFBEAOKGHCABBLGH $.
 $( (New usage is discouraged.) $) 
 merco1lem5 $p |- ( ( ( ( ph -> F. ) -> ch ) -> ta ) -> ( ph -> ta ) ) $=
 ( wi wfal merco1lem4 merco1 ax-mp ) CADZAEDZDBDJBDZDKCDACDDIJBFCAABKGH $.
 $( (New usage is discouraged.) $) 
 merco1lem6 $p |- ( ( ph -> ( ph -> ps ) ) -> ( ch -> ( ph -> ps ) ) ) $=
 ( wi wfal merco1lem5 merco1lem3 ax-mp merco1 ) ABDZEDCEDZDZEDZADZAJDCJDDJME
 DZDZNLODZPOEDMDQLEEFOELGHJKOFHABMGHJECEAIH $.
 $( (New usage is discouraged.) $) 
 merco1lem7 $p |- ( ph -> ( ( ( ps -> ch ) -> ps ) -> ps ) ) $=
 ( wi wfal merco1lem5 merco1 ax-mp merco1lem6 ) BCDZBDZKBDZDZALDBEDKEDZDCDJD
 MBNCFBEKCJGHKBAIH $.
 $( (New usage is discouraged.) $) 
 retbwax3 $p |- ( ( ( ph -> ps ) -> ph ) -> ph ) $=
 ( wi retbwax2 merco1lem7 ax-mp ) AAACCZABCACACAADGABEF $.
 $( (New usage is discouraged.) $) 
 merco1lem8 $p |- ( ph -> ( ( ps -> ( ps -> ch ) ) -> ( ps -> ch ) ) ) $=
 ( wi merco1lem6 ax-mp ) BBCDZDZHGDZDAIDBCHEHGAEF $.
 $( (New usage is discouraged.) $) 
 merco1lem9 $p |- ( ( ph -> ( ph -> ps ) ) -> ( ph -> ps ) ) $=
 ( wfal wi merco1lem8 ax-mp ) CADZAABDZDHDZDZIGABEJABEF $.
 $( (New usage is discouraged.) $) 
 merco1lem10 $p |- ( ( ( ( ( ph -> ps ) -> ch ) -> ( ta -> ch ) ) -> ph ) ->
 ( th -> ph ) ) $=
 ( wi wfal merco1 merco1lem2 ax-mp ) ABFZDGFZFCAFEGFFAFZGFZFKCFECFFZFZOAFDAF
 FMKFOFPCAEAKHMKOLIJABDNOHJ $.
 $( (New usage is discouraged.) $) 
 merco1lem11 $p |- ( ( ph -> ps ) -> ( ( ( ch -> ( ph -> ta ) ) -> F. ) -> ps
 ) ) $=
 ( wi wfal merco1lem5 merco1lem3 ax-mp merco1lem4 merco1 merco1lem2 ) ADEZBA
 EZCMEZFEZFEZEZFEZFEZEZABEPBEEZOTEZUAQTEZUCRTEZUDTFESEUERFFGTFRHINQTJIOFTGIC
 MTJISAEUBEUAUBEBAPFAKSAUBDLII $.
 $( (New usage is discouraged.) $) 
 merco1lem12 $p |- ( ( ph -> ps ) -> ( ( ( ch -> ( ph -> ta ) ) -> ph ) -> ps
 ) ) $=
 ( wi wfal merco1lem3 merco1 ax-mp merco1lem9 merco1lem11 ) BAEZCADEZEZAEZFE
 ZEFEAEZABEOBEEOAEZQOREZRMPECFEZENESMPCGADOTNHIOAJIOALFKIBAOFAHI $.
 $( (New usage is discouraged.) $) 
 merco1lem13 $p |- ( ( ( ( ph -> ps ) -> ( ch -> ps ) ) -> ta ) -> ( ph ->
 ta ) ) $=
 ( wi wfal merco1 merco1lem4 ax-mp merco1lem12 ) DAEZAFEEAEABECBEEZEZLDEADEE
 ALEZMBAECFEEAEZAELENBACAAGOALHIALKFJIDAAALGI $.
 $( (New usage is discouraged.) $) 
 merco1lem14 $p |- ( ( ( ( ph -> ps ) -> ps ) -> ch ) -> ( ph -> ch ) ) $=
 ( wi wfal merco1lem13 merco1lem8 merco1 ax-mp merco1lem9 merco1lem12 ) CADZ
 AEDDADABDZBDZDZNCDACDDANDZOMNDNDZPDZPABMNFRRPDZDZSPADREDDADZQDTUAMBGPARAQHI
 RPJIIANLEKICAAANHI $.
 $( (New usage is discouraged.) $) 
 merco1lem15 $p |- ( ( ph -> ps ) -> ( ph -> ( ch -> ps ) ) ) $=
 ( wi merco1lem14 merco1lem13 ax-mp ) ABDZBDCBDZDAIDZDHJDABIEHBCJFG $.
 $( (New usage is discouraged.) $) 
 merco1lem16 $p |- ( ( ( ph -> ( ps -> ch ) ) -> ta ) -> ( ( ph -> ch ) -> ta
 ) ) $=
 ( wi wfal merco1lem15 merco1lem11 ax-mp merco1 ) DAEZACEZFEEFEABCEEZEZMDELD
 EELMENACBGLMKFHIDALFMJI $.
 $( (New usage is discouraged.) $) 
 merco1lem17 $p |- ( ( ( ( ( ph -> ps ) -> ph ) -> ch ) -> ta ) -> ( ( ph ->
 ch ) -> ta ) ) $=
 ( wi merco1lem11 merco1lem7 merco1 ax-mp merco1lem9 merco1lem16 merco1lem4
 wfal ) DAEZACEZMEZECEZABEAEZCEZEZSDEODEEPCEZSEZTPOEZSEZUBOSEZUDCAEZRMEEMEAE
 ZUERAEZUGEZUGRAUFMFUIUIUGEZEZUJUGAEUIMEEAEZUHEUKULABGUGAUIAUHHIUIUGJIICARMA
 HISAEZUCMEEMEOEZUEUDEUCOEZUNEZUNUCOUMMFUPUPUNEZEZUQUNAEUPMEEAEZUOEURUSOMGUN
 AUPAUOHIUPUNJIISAUCMOHIIPACSKIUMQMEEMEUAEZUBTEQUAEUTNPCLQUAUMMFISAQMUAHIIDA
 OCSHI $.
 $( (New usage is discouraged.) $) 
 merco1lem18 $p |- ( ( ph -> ( ps -> ch ) ) -> ( ( ps -> ph ) -> ( ps ->
 ch ) ) ) $=
 ( wfal merco1 merco1lem17 ax-mp merco1lem5 merco1lem3 merco1lem4 merco1lem2
 wi merco1lem9 ) BALZABCLZLZNOLZLZLZROBLZALRLZSTNDLZLTLALRLUAOBNTAETUBARFGBC
 ARFGSSRLZLZUCQRDLSDLZLZDLZDLZLZUDRUHLZUIUFUHLZUJUHDLUGLUKUFDDHUHDUFIGRUEUHH
 GPQUHJGUGNLUDLUIUDLRDSDNEUGNUDOKGGSRMGG $.
 $( (New usage is discouraged.) $) 
 retbwax1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( wi merco1lem18 merco1lem16 ax-mp merco1lem15 merco1lem14 wfal merco1lem10
 merco1 merco1lem9 merco1lem13 ) BCDZABDZACDZDZDZPOQDZDZBQDRDSBACEBACRFGOSUA
 DZDZUBSRDUBDZUCRUBDZUDRUADUEPQOHRUASHGRSUAEGORUBIGUCUBDZJDZUADZUFUGTDZUHUFQ
 DZTDZUIOUBQITADZUGJDZDZQDUJDZUKUIDQADZUGDZUMDUNDZUOUMJDULJDDUGDUQDURUGJJUPU
 LKUMJULUGUQLGQAUFUMUNLGTAUGQUJLGGUGTPHGUHUBDUFDZUFDZUHUFDUSUTDUTUFJUAUSSKUS
 UFMGUHUBUCUFNGGGG $.
 $( (New usage is discouraged.) $) 
 merco2 $p |- ( ( ( ph -> ps ) -> ( ( F. -> ch ) -> th ) ) -> ( ( th
 -> ph ) -> ( ta -> ( et -> ph ) ) ) ) $=
 ( wi wfal falim pm2.04 mpi jarl idd jad looinv 3syl a1dd a1i com4l ) FABGZH
 CGZDGGZDAGZEAUBUCEAGGGFUBUCAEUBTDGZADGDGUCAGUBUAUDCITUADJKUDADDABDLUDDMNADO
 PQRS $.
 $( (New usage is discouraged.) $) 
 mercolem1 $p |- ( ( ( ph -> ps ) -> ch ) -> ( ps -> ( th -> ch ) ) ) $=
 ( wi wfal merco2 ax-mp ) AAEZFAEZAEEIAIEEEZABEZCEZBDCEZEZEZAAAAAAGZKKPEZQCA
 EZJLEZEZPEZKREZCAALBDGPTEJUAEEZUBUCETOEJPEEZUDOJFEZEFBETEEUEBNAFJAGOUFBTJMG
 HTOAPJSGHPTAUAKKGHHHH $.
 $( (New usage is discouraged.) $) 
 mercolem2 $p |- ( ( ( ph -> ps ) -> ph ) -> ( ch -> ( th -> ph ) ) ) $=
 ( wi wfal merco2 ax-mp ) AAEZFAEZAEEIAIEEEZABEZAEZCDAEEZEZAAAAAAGZKKOEZPIJL
 EZEZOEZKQEZAAALCDGOREJSEEZTUAERNEJOEEZUBNLEJREEZUCLJFEZEJNEEUDABAFCDGLUEANJ
 JGHNLARJMGHRNAOJIGHORASKKGHHHH $.
 $( (New usage is discouraged.) $) 
 mercolem3 $p |- ( ( ps -> ch ) -> ( ps -> ( ph -> ch ) ) ) $=
 ( wi wfal merco2 mercolem2 ax-mp ) AADZEADZADDIAIDDDZBCDZBACDZDZDZAAAAAAFZK
 KODZPCADZJBDZDZODZKQDZCAABBAFOSDJTDDZUAUBDSNDJODDZUCNBDJSDDUDBMJJGNBASJLFHS
 NAOJRFHOSATKKFHHHH $.
 $( (New usage is discouraged.) $) 
 mercolem4 $p |- ( ( th -> ( et -> ph ) ) -> ( ( ( th -> ch )
 -> ph ) -> ( ta -> ( et -> ph ) ) ) ) $=
 ( wi wfal merco2 mercolem1 ax-mp mercolem3 ) AAFZGAFZAFFLALFFFZCEAFZFZCBFZA
 FZDOFFZFZAAAAAAHZNNTFZUAOAFZMCFFZTFZNUBFZOAACRDHTCFZMUDFFZUEUFFUGUDFZUHQMTF
 FZUIMQFZTFZUJLUKFSFULAAAQDEHLUKSPIJMQTMIJCBATUCMHJMUGUDKJTCAUDNNHJJJJ $.
 $( (New usage is discouraged.) $) 
 mercolem5 $p |- ( th -> ( ( th -> ph ) -> ( ta -> ( ch -> ph ) ) ) ) $=
 ( wi wfal merco2 mercolem1 ax-mp mercolem2 ) AAEZFAEZAEEKAKEEEZCCAEDBAEEEZE
 ZAAAAAAGZMMOEZPLCEZOEZMQEZKRENESAAACDBGKRNCHIOCELREESTECNLLJOCARMMGIIII $.
 $( (New usage is discouraged.) $) 
 mercolem6 $p |- ( ( ph -> ( ps -> ( ph -> ch ) ) )
 -> ( ps -> ( ph -> ch ) ) ) $=
 ( wi wfal merco2 mercolem1 ax-mp mercolem5 mercolem4 ) AADZEADADDKAKDDDZABA
 CDZDZDZNDZAAAAAAFZLLPDZQLLRDZQORDZLSDZLTQMRDZLTDZAODZMDPDUBAOMBGUDMPLGHATDU
 BUCDNOALIRCALOJHHHLTUADZQPUADZLUEDZALDZPDSDUFALPLGUHPSLGHOUEDUFUGDRLOLIUANO
 LTJHHHHHHH $.
 $( (New usage is discouraged.) $) 
 mercolem7 $p |- ( ( ph -> ps ) -> ( ( ( ph -> ch )
 -> ( th -> ps ) ) -> ( th -> ps ) ) ) $=
 ( wi wfal merco2 mercolem3 mercolem6 ax-mp mercolem5 mercolem4 ) AAEZFAEAEE
 MAMEEEZABEZACEZDBEZEZQEZEZAAAAAAGPSEZNTEZRUAEUARPQHRPQIJATEUAUBEBDARKSCANOL
 JJJ $.
 $( (New usage is discouraged.) $) 
 mercolem8 $p |- ( ( ph -> ps ) -> ( ( ps -> ( ph -> ch ) )
 -> ( ta -> ( th -> ( ph -> ch ) ) ) ) ) $=
 ( wi wfal merco2 mercolem3 ax-mp mercolem7 ) AAFZGAFZAFFLALFFFZABFZBACFZFED
 PFFFZFZAAAAAAHZNNRFZSPMBFZFUAFZRFZNTFZUBQFUCPUAABEDHOUBQIJRMUBFZFUEFZUCUDFO
 UBFUFABCMKOUBQMKJRUEAUBNNHJJJJ $.
 $( (New usage is discouraged.) $) 
 re1tbw1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( wi mercolem3 mercolem8 mercolem6 ax-mp ) BCDZABDZIACDZDZDZDZMJNDZNIBKDZDZ
 OABCEPNDZQODZPMDZRJTDTABCIJFJPLGHIPMEHQRSDZDUAIPMJQFQROGHHHJILGHIJKGH $.
 $( (New usage is discouraged.) $) 
 re1tbw2 $p |- ( ph -> ( ps -> ph ) ) $=
 ( wi mercolem1 ax-mp mercolem6 ) BABACZCZCZHAICZIAACZACHCJAAABDKAHBDEABGFEB
 AAFE $.
 $( (New usage is discouraged.) $) 
 re1tbw3 $p |- ( ( ( ph -> ps ) -> ph ) -> ph ) $=
 ( wi mercolem2 mercolem6 ax-mp ) AACZACAGCCZABCACZACZAAAADIHJCZCKABHIDIHAEF
 F $.
 $( (New usage is discouraged.) $) 
 re1tbw4 $p |- ( F. -> ph ) $=
 ( wi wfal re1tbw3 re1tbw2 re1tbw1 ax-mp mercolem3 merco2 ) AABZCABZJABZABZJ
 AADALBMJBAJEALAFGGZJJKBZNKKBZJOBZKABZKBZKBZPKADKSBTPBKREKSKFGGRPBPQBCKAHKAA
 KJJIGGGG $.
 $( (New usage is discouraged.) $) 
 rb-bijust $p |- ( ( ph <-> ps ) <->
 -. ( -. ( -. ph \/ ps ) \/ -. ( -. ps \/ ph ) ) ) $=
 ( wb wi wn wo dfbi1 imor notbii imbi12i pm4.62 3bitri ) ABCABDZBADZEZDZEAEB
 FZBEAFZEZDZEQESFZEABGPTMQOSABHNRBAHIJITUAQRKIL $.
 $( (New usage is discouraged.) $) 
 rb-imdf $p |- -. ( -. ( -. ( ph -> ps ) \/ ( -. ph \/ ps ) )
 \/ -. ( -. ( -. ph \/ ps ) \/ ( ph -> ps ) ) ) $=
 ( wi wn wo wb imor rb-bijust mpbi ) ABCZADBEZFJDKEDKDJEDEDABGJKHI $.
 ${
 anmp.min $e |- ph $.
 anmp.maj $e |- ( -. ph \/ ps ) $.
 $( (New usage is discouraged.) $) 
 anmp $p |- ps $=
 ( imorri ax-mp ) ABCABDEF $.
 $}
 $( (New usage is discouraged.) $) 
 rb-ax1 $p |- ( -. ( -. ps \/ ch ) \/ ( -. ( ph \/ ps ) \/ ( ph \/ ch ) ) ) $=
 ( wn wo wi orim2 imor 3imtr3i imori ) BDCEZABEZDACEZEZBCFLMFKNABCGBCHLMHIJ
 $.
 $( (New usage is discouraged.) $) 
 rb-ax2 $p |- ( -. ( ph \/ ps ) \/ ( ps \/ ph ) ) $=
 ( wo wn pm1.4 con3i con1i orri ) ABCZDZBACZKJIKABEFGH $.
 $( (New usage is discouraged.) $) 
 rb-ax3 $p |- ( -. ph \/ ( ps \/ ph ) ) $=
 ( wn wo pm2.46 con1i orri ) ACZBADZIHBAEFG $.
 $( (New usage is discouraged.) $) 
 rb-ax4 $p |- ( -. ( ph \/ ph ) \/ ph ) $=
 ( wo wn pm1.2 con3i con1i orri ) AABZCZAAIHAADEFG $.
 ${
 rbsyl.1 $e |- ( -. ps \/ ch ) $.
 rbsyl.2 $e |- ( ph \/ ps ) $.
 $( (New usage is discouraged.) $) 
 rbsyl $p |- ( ph \/ ch ) $=
 ( wo wn rb-ax1 anmp ) ABFZACFZEBGCFJGKFDABCHII $.
 $}
 ${
 rblem1.1 $e |- ( -. ph \/ ps ) $.
 rblem1.2 $e |- ( -. ch \/ th ) $.
 $( (New usage is discouraged.) $) 
 rblem1 $p |- ( -. ( ph \/ ch ) \/ ( ps \/ th ) ) $=
 ( wo wn rb-ax1 anmp rb-ax2 rbsyl ) ACGHZBCGZBDGZCHDGNHOGFBCDIJMCBGZNCBKMC
 AGZPAHBGQHPGECABIJACKLLL $.
 $}
 $( (New usage is discouraged.) $) 
 rblem2 $p |- ( -. ( ch \/ ph ) \/ ( ch \/ ( ph \/ ps ) ) ) $=
 ( wn wo rb-ax2 rb-ax3 rbsyl rb-ax1 anmp ) ADZABEZECAEDCLEEKBAELBAFABGHCALIJ
 $.
 $( (New usage is discouraged.) $) 
 rblem3 $p |- ( -. ( ch \/ ph ) \/ ( ( ch \/ ps ) \/ ph ) ) $=
 ( wo wn rb-ax2 rblem2 rbsyl ) CADEZACBDZDZJADAJFIACDKCBAGCAFHH $.
 ${
 rblem4.1 $e |- ( -. ph \/ th ) $.
 rblem4.2 $e |- ( -. ps \/ ta ) $.
 rblem4.3 $e |- ( -. ch \/ et ) $.
 $( (New usage is discouraged.) $) 
 rblem4 $p |- ( -. ( ( ph \/ ps ) \/ ch ) \/ ( ( et \/ ta ) \/ th ) ) $=
 ( wo wn rblem1 rb-ax2 rb-ax1 anmp rbsyl rb-ax4 rblem2 rb-ax3 ) ABJZCJKZCB
 JZAJZFEJZDJUBUDADCFBEIHLGLUABCJZAJZUCUFKZAUBJZUCAUBMUGAUEJZUHUEKUBJUIKUHJ
 BCMAUEUBNOUEAMPPUAUFUFJUFUFQTUFCUFTKUIUFAUEMBCARPCKZUEJUJUFJCBSUEAUJROLPP
 P $.
 $}
 $( (New usage is discouraged.) $) 
 rblem5 $p |- ( -. ( -. -. ph \/ ps ) \/ ( -. -. ps \/ ph ) ) $=
 ( wn wo rb-ax2 rb-ax4 rb-ax3 rbsyl anmp rblem1 ) ACZCZBDCABCZCZDNADANELABNK
 ADLCZADKAADAAFAAGHZKOAAOLDLODOLLDLLFLLGHOLEIPJINMDMNDNMMDMMFMMGHNMEIJH $.
 ${
 rblem6.1 $e |- -. ( -. ( -. ph \/ ps ) \/ -. ( -. ps \/ ph ) ) $.
 $( (New usage is discouraged.) $) 
 rblem6 $p |- ( -. ph \/ ps ) $=
 ( wn wo rb-ax4 rb-ax3 rbsyl rb-ax2 anmp rblem3 rblem5 ) ADBEZDZBDAEDZEZDZ
 MCNDZPEZQDMEPREZSNREZTRNEUARNNENNFNNGHRNIJRONKJPRIJMPLJJ $.
 $}
 ${
 rblem7.1 $e |- -. ( -. ( -. ph \/ ps ) \/ -. ( -. ps \/ ph ) ) $.
 $( (New usage is discouraged.) $) 
 rblem7 $p |- ( -. ps \/ ph ) $=
 ( wn wo rb-ax3 rblem5 anmp ) ADBEDZBDAEZDZEZDZJCKDLEMDJEKIFJLGHH $.
 $}
 ${
 re1axmp.min $e |- ph $.
 re1axmp.maj $e |- ( ph -> ps ) $.
 $( (New usage is discouraged.) $) 
 re1axmp $p |- ps $=
 ( wi wn wo rb-imdf rblem6 anmp ) ABCABEZAFBGZDKLABHIJJ $.
 $}
 $( (New usage is discouraged.) $) 
 re2luk1 $p |- ( ( ph -> ps ) -> ( ( ps -> ch ) -> ( ph -> ch ) ) ) $=
 ( wi wn rb-imdf rblem7 rblem6 rb-ax2 rb-ax4 rb-ax3 rbsyl anmp rblem1 rb-ax1
 wo rblem4 ) ABDZEZBCDZACDZDZPZRUBDZSTEZUAPZUBUBUFTUAFGSAEZBPZUFUHEZBECPZEZU
 GCPZPZUFUKUEULUAUEUJPZUKEZUEPZTUJBCFHUNEUEUOPUPUEUOIUEUEUJUOUEEUEUEPUEUEJUE
 UEKLUOUKPUKUOPUOUKUKPUKUKJUKUKKLZUOUKIMNLMUAULACFGNUKUIULPZPZUIUMPZUGBCOUSE
 ZUMUIPZUTUMUIIVAURUKPVBUIULUKUIULUKUIEUIUIPUIUIJUIUIKLULEULULPULULJULULKLUQ
 QUKURILLMLRUHABFHLLUDUCRUBFGM $.
 $( (New usage is discouraged.) $) 
 re2luk2 $p |- ( ( -. ph -> ph ) -> ph ) $=
 ( wn wi wo rb-ax4 rb-ax3 rbsyl rb-ax2 anmp rblem1 rb-imdf rblem6 rblem7 ) A
 BZACZBZADZOACZPNBZADZATBAADZAAEZSAAANADSBZADNUAAUBAAFGZNUCAAUCSDSUCDUCSSDSS
 ESSFGUCSHIUDJIUDJGOTNAKLGRQOAKMI $.
 $( (New usage is discouraged.) $) 
 re2luk3 $p |- ( ph -> ( -. ph -> ps ) ) $=
 ( wn wi wo rb-imdf rblem7 rb-ax4 rb-ax3 rbsyl rb-ax2 anmp rblem2 ) ACZNBDZE
 ZAODZNNCZBEZOOSNBFGNREZNSERNETRNNENNHNNIJRNKLRBNMLJQPAOFGL $.
 ${
 mptnan.min $e |- ph $.
 mptnan.maj $e |- -. ( ph /\ ps ) $.
 mptnan $p |- -. ps $=
 ( wn imnani ax-mp ) ABECABDFG $.
 $}
 ${
 mptxor.min $e |- ph $.
 mptxor.maj $e |- ( ph \/_ ps ) $.
 mptxor $p |- -. ps $=
 ( wxo wa wn xornan ax-mp mptnan ) ABCABEABFGDABHIJ $.
 $}
 ${
 mtpor.min $e |- -. ph $.
 mtpor.max $e |- ( ph \/ ps ) $.
 mtpor $p |- ps $=
 ( wn ori ax-mp ) AEBCABDFG $.
 $}
 ${
 mtpxor.min $e |- -. ph $.
 mtpxor.maj $e |- ( ph \/_ ps ) $.
 mtpxor $p |- ps $=
 ( wxo wo xoror ax-mp mtpor ) ABCABEABFDABGHI $.
 $}
 ${
 stoic1.1 $e |- ( ( ph /\ ps ) -> th ) $.
 stoic1a $p |- ( ( ph /\ -. th ) -> -. ps ) $=
 ( ex con3dimp ) ABCABCDEF $.
 stoic1b $p |- ( ( ps /\ -. th ) -> -. ph ) $=
 ( ancoms stoic1a ) BACABCDEF $.
 $}
 ${
 stoic2a.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 stoic2a.2 $e |- ( ( ph /\ ch ) -> th ) $.
 $( (New usage is discouraged.) $) 
 stoic2a $p |- ( ( ph /\ ps ) -> th ) $=
 ( syldan ) ABCDEFG $.
 $}
 ${
 stoic2b.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 stoic2b.2 $e |- ( ( ph /\ ps /\ ch ) -> th ) $.
 $( (New usage is discouraged.) $) 
 stoic2b $p |- ( ( ph /\ ps ) -> th ) $=
 ( mpd3an3 ) ABCDEFG $.
 $}
 ${
 stoic3.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 stoic3.2 $e |- ( ( ch /\ th ) -> ta ) $.
 stoic3 $p |- ( ( ph /\ ps /\ th ) -> ta ) $=
 ( wa sylan 3impa ) ABDEABHCDEFGIJ $.
 $}
 ${
 stoic4a.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 stoic4a.2 $e |- ( ( ch /\ ph /\ th ) -> ta ) $.
 stoic4a $p |- ( ( ph /\ ps /\ th ) -> ta ) $=
 ( w3a 3adant3 simp1 simp3 syl3anc ) ABDHCADEABCDFIABDJABDKGL $.
 $}
 ${
 stoic4b.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 stoic4b.2 $e |- ( ( ( ch /\ ph /\ ps ) /\ th ) -> ta ) $.
 stoic4b $p |- ( ( ph /\ ps /\ th ) -> ta ) $=
 ( w3a 3adant3 simp1 simp2 simp3 syl31anc ) ABDHCABDEABCDFIABDJABDKABDLGM
 $.
 $}
 $v x $.
 $v y $.
 $v z $.
 $v w $.
 $v v $.
 $v u $.
 $v t $.
 vx $f setvar x $.
 vy $f setvar y $.
 vz $f setvar z $.
 vw $f setvar w $.
 vv $f setvar v $.
 vu $f setvar u $.
 vt $f setvar t $.
 $c E. $. 
 wex $a wff E. x ph $.
 df-ex $a |- ( E. x ph <-> -. A. x -. ph ) $.
 alnex $p |- ( A. x -. ph <-> -. E. x ph ) $=
 ( wex wn wal df-ex con2bii ) ABCADBEABFG $.
 eximal $p |- ( ( E. x ph -> ps ) <-> ( -. ps -> A. x -. ph ) ) $=
 ( wex wi wn wal df-ex imbi1i con1b bitri ) ACDZBEAFCGZFZBEBFMELNBACHIMBJK
 $.
 $c F/ $. 
 wnf $a wff F/ x ph $.
 df-nf $a |- ( F/ x ph <-> ( E. x ph -> A. x ph ) ) $.
 nf2 $p |- ( F/ x ph <-> ( A. x ph \/ -. E. x ph ) ) $=
 ( wnf wex wal wi wn wo df-nf imor orcom 3bitri ) ABCABDZABEZFMGZNHNOHABIMNJ
 ONKL $.
 nf3 $p |- ( F/ x ph <-> ( A. x ph \/ A. x -. ph ) ) $=
 ( wnf wal wex wn wo nf2 alnex orbi2i bitr4i ) ABCABDZABEFZGLAFBDZGABHNMLABI
 JK $.
 nf4 $p |- ( F/ x ph <-> ( -. A. x ph -> A. x -. ph ) ) $=
 ( wnf wal wn wo wi nf3 df-or bitri ) ABCABDZAEBDZFKELGABHKLIJ $.
 ${
 nfi.1 $e |- ( E. x ph -> A. x ph ) $.
 nfi $p |- F/ x ph $=
 ( wnf wex wal wi df-nf mpbir ) ABDABEABFGCABHI $.
 $}
 ${
 nfri.1 $e |- F/ x ph $.
 nfri $p |- ( E. x ph -> A. x ph ) $=
 ( wnf wex wal wi df-nf mpbi ) ABDABEABFGCABHI $.
 $}
 ${
 nfd.1 $e |- ( ph -> ( E. x ps -> A. x ps ) ) $.
 nfd $p |- ( ph -> F/ x ps ) $=
 ( wex wal wi wnf df-nf sylibr ) ABCEBCFGBCHDBCIJ $.
 $}
 ${
 nfrd.1 $e |- ( ph -> F/ x ps ) $.
 nfrd $p |- ( ph -> ( E. x ps -> A. x ps ) ) $=
 ( wnf wex wal wi df-nf sylib ) ABCEBCFBCGHDBCIJ $.
 $}
 nftht $p |- ( A. x ph -> F/ x ph ) $=
 ( wal wex ax-1 nfd ) ABCZABGABDEF $.
 nfntht $p |- ( -. E. x ph -> F/ x ph ) $=
 ( wex wn wal pm2.21 nfd ) ABCZDABHABEFG $.
 nfntht2 $p |- ( A. x -. ph -> F/ x ph ) $=
 ( wn wal wex wnf alnex nfntht sylbi ) ACBDABECABFABGABHI $.
 ${
 ax-gen.1 $e |- ph $.
 ax-gen $a |- A. x ph $.
 $}
 ${
 gen2.1 $e |- ph $.
 gen2 $p |- A. x A. y ph $=
 ( wal ax-gen ) ACEBACDFF $.
 $}
 ${
 mpg.1 $e |- ( A. x ph -> ps ) $.
 mpg.2 $e |- ph $.
 mpg $p |- ps $=
 ( wal ax-gen ax-mp ) ACFBACEGDH $.
 $}
 ${
 mpgbi.1 $e |- ( A. x ph <-> ps ) $.
 mpgbi.2 $e |- ph $.
 mpgbi $p |- ps $=
 ( wal ax-gen mpbi ) ACFBACEGDH $.
 $}
 ${
 mpgbir.1 $e |- ( ph <-> A. x ps ) $.
 mpgbir.2 $e |- ps $.
 mpgbir $p |- ph $=
 ( wal ax-gen mpbir ) ABCFBCEGDH $.
 $}
 ${
 nex.1 $e |- -. ph $.
 nex $p |- -. E. x ph $=
 ( wn wex alnex mpgbi ) ADABEDBABFCG $.
 $}
 ${
 nfth.1 $e |- ph $.
 nfth $p |- F/ x ph $=
 ( wnf nftht mpg ) AABDBABECF $.
 $}
 ${
 nfnth.1 $e |- -. ph $.
 nfnth $p |- F/ x ph $=
 ( wn wnf nfntht2 mpg ) ADABEBABFCG $.
 $}
 ${
 hbth.1 $e |- ph $.
 hbth $p |- ( ph -> A. x ph ) $=
 ( wal ax-gen a1i ) ABDAABCEF $.
 $}
 nftru $p |- F/ x T. $=
 ( wtru tru nfth ) BACD $.
 nffal $p |- F/ x F. $=
 ( wfal fal nfnth ) BACD $.
 ${
 sptruw.1 $e |- ph $.
 sptruw $p |- ( A. x ph -> ph ) $=
 ( wal a1i ) AABDCE $.
 $}
 altru $p |- A. x T. $=
 ( wtru tru ax-gen ) BACD $.
 alfal $p |- A. x -. F. $=
 ( wfal wn fal ax-gen ) BCADE $.
 $( (New usage is discouraged.) $) 
 ax-4 $a |- ( A. x ( ph -> ps ) -> ( A. x ph -> A. x ps ) ) $.
 alim $p |- ( A. x ( ph -> ps ) -> ( A. x ph -> A. x ps ) ) $=
 ( ax-4 ) ABCD $.
 ${
 alimi.1 $e |- ( ph -> ps ) $.
 alimi $p |- ( A. x ph -> A. x ps ) $=
 ( wi wal alim mpg ) ABEACFBCFECABCGDH $.
 2alimi $p |- ( A. x A. y ph -> A. x A. y ps ) $=
 ( wal alimi ) ADFBDFCABDEGG $.
 $}
 ala1 $p |- ( A. x ph -> A. x ( ps -> ph ) ) $=
 ( wi ax-1 alimi ) ABADCABEF $.
 al2im $p |- ( A. x ( ph -> ( ps -> ch ) ) ->
 ( A. x ph -> ( A. x ps -> A. x ch ) ) ) $=
 ( wi wal alim syl6 ) ABCEZEDFADFIDFBDFCDFEAIDGBCDGH $.
 ${
 al2imi.1 $e |- ( ph -> ( ps -> ch ) ) $.
 al2imi $p |- ( A. x ph -> ( A. x ps -> A. x ch ) ) $=
 ( wi wal al2im mpg ) ABCFFADGBDGCDGFFDABCDHEI $.
 $}
 ${
 alanimi.1 $e |- ( ( ph /\ ps ) -> ch ) $.
 alanimi $p |- ( ( A. x ph /\ A. x ps ) -> A. x ch ) $=
 ( wal ex al2imi imp ) ADFBDFCDFABCDABCEGHI $.
 $}
 ${
 alimdh.1 $e |- ( ph -> A. x ph ) $.
 alimdh.2 $e |- ( ph -> ( ps -> ch ) ) $.
 alimdh $p |- ( ph -> ( A. x ps -> A. x ch ) ) $=
 ( wal wi al2imi syl ) AADGBDGCDGHEABCDFIJ $.
 $}
 albi $p |- ( A. x ( ph <-> ps ) -> ( A. x ph <-> A. x ps ) ) $=
 ( wb wal biimp al2imi biimpr impbid ) ABDZCEACEBCEJABCABFGJBACABHGI $.
 ${
 albii.1 $e |- ( ph <-> ps ) $.
 albii $p |- ( A. x ph <-> A. x ps ) $=
 ( wb wal albi mpg ) ABEACFBCFECABCGDH $.
 2albii $p |- ( A. x A. y ph <-> A. x A. y ps ) $=
 ( wal albii ) ADFBDFCABDEGG $.
 3albii $p |- ( A. x A. y A. z ph <-> A. x A. y A. z ps ) $=
 ( wal 2albii albii ) AEGDGBEGDGCABDEFHI $.
 $}
 sylgt $p |- ( A. x ( ps -> ch ) ->
 ( ( ph -> A. x ps ) -> ( ph -> A. x ch ) ) ) $=
 ( wi wal alim imim2d ) BCEDFBDFCDFABCDGH $.
 ${
 sylg.1 $e |- ( ph -> A. x ps ) $.
 sylg.2 $e |- ( ps -> ch ) $.
 sylg $p |- ( ph -> A. x ch ) $=
 ( wal alimi syl ) ABDGCDGEBCDFHI $.
 $}
 ${
 alrimih.1 $e |- ( ph -> A. x ph ) $.
 alrimih.2 $e |- ( ph -> ps ) $.
 alrimih $p |- ( ph -> A. x ps ) $=
 ( sylg ) AABCDEF $.
 $}
 ${
 hbxfrbi.1 $e |- ( ph <-> ps ) $.
 hbxfrbi.2 $e |- ( ps -> A. x ps ) $.
 hbxfrbi $p |- ( ph -> A. x ph ) $=
 ( wal albii 3imtr4i ) BBCFAACFEDABCDGH $.
 $}
 alex $p |- ( A. x ph <-> -. E. x -. ph ) $=
 ( wal wn wex notnotb albii alnex bitri ) ABCADZDZBCJBEDAKBAFGJBHI $.
 exnal $p |- ( E. x -. ph <-> -. A. x ph ) $=
 ( wal wn wex alex con2bii ) ABCADBEABFG $.
 2nalexn $p |- ( -. A. x A. y ph <-> E. x E. y -. ph ) $=
 ( wn wex wal df-ex alex albii xchbinxr bicomi ) ADCEZBEZACFZBFZDMLDZBFOLBGN
 PBACHIJK $.
 2exnaln $p |- ( E. x E. y ph <-> -. A. x A. y -. ph ) $=
 ( wex wn wal df-ex alnex albii xchbinxr ) ACDZBDKEZBFAECFZBFKBGMLBACHIJ $.
 2nexaln $p |- ( -. E. x E. y ph <-> A. x A. y -. ph ) $=
 ( wn wal wex 2exnaln bicomi con1bii ) ADCEBEZACFBFZKJDABCGHI $.
 alimex $p |- ( ( ph -> A. x ps ) <-> ( E. x -. ps -> -. ph ) ) $=
 ( wal wi wn wex alex imbi2i con2b bitri ) ABCDZEABFCGZFZEMAFELNABCHIAMJK $.
 ${
 aleximi.1 $e |- ( ph -> ( ps -> ch ) ) $.
 aleximi $p |- ( A. x ph -> ( E. x ps -> E. x ch ) ) $=
 ( wal wex wn con3d al2imi alnex 3imtr3g con4d ) ADFZCDGZBDGZNCHZDFBHZDFOH
 PHAQRDABCEIJCDKBDKLM $.
 $}
 ${
 alexbii.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 alexbii $p |- ( A. x ph -> ( E. x ps <-> E. x ch ) ) $=
 ( wal wex biimpd aleximi biimprd impbid ) ADFBDGCDGABCDABCEHIACBDABCEJIK
 $.
 $}
 exim $p |- ( A. x ( ph -> ps ) -> ( E. x ph -> E. x ps ) ) $=
 ( wi id aleximi ) ABDZABCGEF $.
 ${
 eximi.1 $e |- ( ph -> ps ) $.
 eximi $p |- ( E. x ph -> E. x ps ) $=
 ( wi wex exim mpg ) ABEACFBCFECABCGDH $.
 2eximi $p |- ( E. x E. y ph -> E. x E. y ps ) $=
 ( wex eximi ) ADFBDFCABDEGG $.
 $}
 ${
 eximii.1 $e |- E. x ph $.
 eximii.2 $e |- ( ph -> ps ) $.
 eximii $p |- E. x ps $=
 ( wex eximi ax-mp ) ACFBCFDABCEGH $.
 $}
 exa1 $p |- ( E. x ph -> E. x ( ps -> ph ) ) $=
 ( wi ax-1 eximi ) ABADCABEF $.
 19.38 $p |- ( ( E. x ph -> A. x ps ) -> A. x ( ph -> ps ) ) $=
 ( wex wal wi wn alnex pm2.21 alimi sylbir ala1 ja ) ACDZBCEABFZCEZNGAGZCEPA
 CHQOCABIJKBACLM $.
 19.38a $p |-
 ( F/ x ph -> ( ( E. x ph -> A. x ps ) <-> A. x ( ph -> ps ) ) ) $=
 ( wnf wex wal wi 19.38 id nfrd alim syl9 impbid2 ) ACDZACEZBCFZGABGCFZABCHN
 OACFQPNACNIJABCKLM $.
 19.38b $p |-
 ( F/ x ps -> ( ( E. x ph -> A. x ps ) <-> A. x ( ph -> ps ) ) ) $=
 ( wnf wex wal wi 19.38 exim id nfrd syl9r impbid2 ) BCDZACEZBCFZGABGCFZABCH
 QOBCENPABCINBCNJKLM $.
 imnang $p |- ( A. x ( ph -> -. ps ) <-> A. x -. ( ph /\ ps ) ) $=
 ( wn wi wa imnan albii ) ABDEABFDCABGH $.
 alinexa $p |- ( A. x ( ph -> -. ps ) <-> -. E. x ( ph /\ ps ) ) $=
 ( wn wi wal wa wex imnang alnex bitri ) ABDECFABGZDCFLCHDABCILCJK $.
 exnalimn $p |- ( E. x ( ph /\ ps ) <-> -. A. x ( ph -> -. ps ) ) $=
 ( wn wi wal wa wex alinexa con2bii ) ABDECFABGCHABCIJ $.
 alexn $p |- ( A. x E. y -. ph <-> -. E. x A. y ph ) $=
 ( wn wex wal exnal albii alnex bitri ) ADCEZBFACFZDZBFLBEDKMBACGHLBIJ $.
 2exnexn $p |- ( E. x A. y ph <-> -. A. x E. y -. ph ) $=
 ( wn wex wal alexn con2bii ) ADCEBFACFBEABCGH $.
 exbi $p |- ( A. x ( ph <-> ps ) -> ( E. x ph <-> E. x ps ) ) $=
 ( wb id alexbii ) ABDZABCGEF $.
 ${
 exbii.1 $e |- ( ph <-> ps ) $.
 exbii $p |- ( E. x ph <-> E. x ps ) $=
 ( wb wex exbi mpg ) ABEACFBCFECABCGDH $.
 $}
 ${
 2exbii.1 $e |- ( ph <-> ps ) $.
 2exbii $p |- ( E. x E. y ph <-> E. x E. y ps ) $=
 ( wex exbii ) ADFBDFCABDEGG $.
 $}
 ${
 3exbii.1 $e |- ( ph <-> ps ) $.
 3exbii $p |- ( E. x E. y E. z ph <-> E. x E. y E. z ps ) $=
 ( wex exbii 2exbii ) AEGBEGCDABEFHI $.
 $}
 nfbiit $p |- ( A. x ( ph <-> ps ) -> ( F/ x ph <-> F/ x ps ) ) $=
 ( wb wal wex wi wnf exbi albi imbi12d df-nf 3bitr4g ) ABDCEZACFZACEZGBCFZBC
 EZGACHBCHNOQPRABCIABCJKACLBCLM $.
 ${
 nfbii.1 $e |- ( ph <-> ps ) $.
 nfbii $p |- ( F/ x ph <-> F/ x ps ) $=
 ( wb wnf nfbiit mpg ) ABEACFBCFECABCGDH $.
 ${
 nfxfr.2 $e |- F/ x ps $.
 nfxfr $p |- F/ x ph $=
 ( wnf nfbii mpbir ) ACFBCFEABCDGH $.
 $}
 ${
 nfxfrd.2 $e |- ( ch -> F/ x ps ) $.
 nfxfrd $p |- ( ch -> F/ x ph ) $=
 ( wnf nfbii sylibr ) CBDGADGFABDEHI $.
 $}
 $}
 nfnbi $p |- ( F/ x ph <-> F/ x -. ph ) $=
 ( wn wex wal wi wnf exnal imbi1i df-nf nf4 3bitr4ri ) ACZBDZMBEZFABECZOFMBG
 ABGNPOABHIMBJABKL $.
 nfnt $p |- ( F/ x ph -> F/ x -. ph ) $=
 ( wnf wn nfnbi biimpi ) ABCADBCABEF $.
 ${
 nfn.1 $e |- F/ x ph $.
 nfn $p |- F/ x -. ph $=
 ( wnf wn nfnt ax-mp ) ABDAEBDCABFG $.
 $}
 ${
 nfnd.1 $e |- ( ph -> F/ x ps ) $.
 nfnd $p |- ( ph -> F/ x -. ps ) $=
 ( wnf wn nfnt syl ) ABCEBFCEDBCGH $.
 $}
 exanali $p |- ( E. x ( ph /\ -. ps ) <-> -. A. x ( ph -> ps ) ) $=
 ( wn wa wex wi wal annim exbii exnal bitri ) ABDEZCFABGZDZCFNCHDMOCABIJNCKL
 $.
 2exanali $p |- ( -. E. x E. y ( ph /\ -. ps ) <->
 A. x A. y ( ph -> ps ) ) $=
 ( wi wn wex wal wa 2nalexn con1bii annim 2exbii xchnxbir ) ABEZFZDGCGZODHCH
 ZABFIZDGCGRQOCDJKSPCDABLMN $.
 exancom $p |- ( E. x ( ph /\ ps ) <-> E. x ( ps /\ ph ) ) $=
 ( wa ancom exbii ) ABDBADCABEF $.
 ${
 exan.1 $e |- E. x ph $.
 exan.2 $e |- ps $.
 exan $p |- E. x ( ph /\ ps ) $=
 ( wa jctr eximii ) AABFCDABEGH $.
 $}
 ${
 alrimdh.1 $e |- ( ph -> A. x ph ) $.
 alrimdh.2 $e |- ( ps -> A. x ps ) $.
 alrimdh.3 $e |- ( ph -> ( ps -> ch ) ) $.
 alrimdh $p |- ( ph -> ( ps -> A. x ch ) ) $=
 ( wal alimdh syl5 ) BBDHACDHFABCDEGIJ $.
 $}
 ${
 eximdh.1 $e |- ( ph -> A. x ph ) $.
 eximdh.2 $e |- ( ph -> ( ps -> ch ) ) $.
 eximdh $p |- ( ph -> ( E. x ps -> E. x ch ) ) $=
 ( wal wex wi aleximi syl ) AADGBDHCDHIEABCDFJK $.
 $}
 ${
 nexdh.1 $e |- ( ph -> A. x ph ) $.
 nexdh.2 $e |- ( ph -> -. ps ) $.
 nexdh $p |- ( ph -> -. E. x ps ) $=
 ( wn wal wex alrimih alnex sylib ) ABFZCGBCHFALCDEIBCJK $.
 $}
 ${
 albidh.1 $e |- ( ph -> A. x ph ) $.
 albidh.2 $e |- ( ph -> ( ps <-> ch ) ) $.
 albidh $p |- ( ph -> ( A. x ps <-> A. x ch ) ) $=
 ( wb wal alrimih albi syl ) ABCGZDHBDHCDHGALDEFIBCDJK $.
 $}
 ${
 exbidh.1 $e |- ( ph -> A. x ph ) $.
 exbidh.2 $e |- ( ph -> ( ps <-> ch ) ) $.
 exbidh $p |- ( ph -> ( E. x ps <-> E. x ch ) ) $=
 ( wal wex wb alexbii syl ) AADGBDHCDHIEABCDFJK $.
 $}
 exsimpl $p |- ( E. x ( ph /\ ps ) -> E. x ph ) $=
 ( wa simpl eximi ) ABDACABEF $.
 exsimpr $p |- ( E. x ( ph /\ ps ) -> E. x ps ) $=
 ( wa simpr eximi ) ABDBCABEF $.
 19.26 $p |- ( A. x ( ph /\ ps ) <-> ( A. x ph /\ A. x ps ) ) $=
 ( wa wal simpl alimi simpr jca id alanimi impbii ) ABDZCEZACEZBCEZDNOPMACAB
 FGMBCABHGIABMCMJKL $.
 19.26-2 $p |- ( A. x A. y ( ph /\ ps ) <->
 ( A. x A. y ph /\ A. x A. y ps ) ) $=
 ( wa wal 19.26 albii bitri ) ABEDFZCFADFZBDFZEZCFKCFLCFEJMCABDGHKLCGI $.
 19.26-3an $p |- ( A. x ( ph /\ ps /\ ch )
 <-> ( A. x ph /\ A. x ps /\ A. x ch ) ) $=
 ( wa wal w3a 19.26 anbi1i df-3an albii bitri 3bitr4i ) ABEZDFZCDFZEZADFZBDF
 ZEZPEABCGZDFZRSPGOTPABDHIUBNCEZDFQUAUCDABCJKNCDHLRSPJM $.
 ${
 hban.1 $e |- ( ph -> A. x ph ) $.
 hban.2 $e |- ( ps -> A. x ps ) $.
 hban $p |- ( ( ph /\ ps ) -> A. x ( ph /\ ps ) ) $=
 ( wa wal pm3.2 alrimdh imp ) ABABFZCGABKCDEABHIJ $.
 hb3an.3 $e |- ( ch -> A. x ch ) $.
 hb3an $p |- ( ( ph /\ ps /\ ch ) -> A. x ( ph /\ ps /\ ch ) ) $=
 ( w3a wa df-3an hban hbxfrbi ) ABCHABIZCIDABCJMCDABDEFKGKL $.
 $}
 19.29 $p |- ( ( A. x ph /\ E. x ps ) -> E. x ( ph /\ ps ) ) $=
 ( wal wex wa pm3.2 aleximi imp ) ACDBCEABFZCEABJCABGHI $.
 19.29r $p |- ( ( E. x ph /\ A. x ps ) -> E. x ( ph /\ ps ) ) $=
 ( wal wex wa pm3.21 aleximi impcom ) BCDACEABFZCEBAJCBAGHI $.
 19.29r2 $p |- ( ( E. x E. y ph /\ A. x A. y ps ) ->
 E. x E. y ( ph /\ ps ) ) $=
 ( wex wal wa 19.29r eximi syl ) ADEZCEBDFZCFGKLGZCEABGDEZCEKLCHMNCABDHIJ $.
 19.29x $p |- ( ( E. x A. y ph /\ A. x E. y ps ) ->
 E. x E. y ( ph /\ ps ) ) $=
 ( wal wex wa 19.29r 19.29 eximi syl ) ADEZCFBDFZCEGLMGZCFABGDFZCFLMCHNOCABD
 IJK $.
 19.35 $p |- ( E. x ( ph -> ps ) <-> ( A. x ph -> E. x ps ) ) $=
 ( wi wex wal pm2.27 aleximi com12 wn exnal pm2.21 eximi sylbir exa1 impbii
 ja ) ABDZCEZACFZBCEZDTSUAARBCABGHITUASTJAJZCESACKUBRCABLMNBACOQP $.
 ${
 19.35i.1 $e |- E. x ( ph -> ps ) $.
 19.35i $p |- ( A. x ph -> E. x ps ) $=
 ( wi wex wal 19.35 mpbi ) ABECFACGBCFEDABCHI $.
 $}
 ${
 19.35ri.1 $e |- ( A. x ph -> E. x ps ) $.
 19.35ri $p |- E. x ( ph -> ps ) $=
 ( wi wex wal 19.35 mpbir ) ABECFACGBCFEDABCHI $.
 $}
 19.25 $p |- ( A. y E. x ( ph -> ps ) ->
 ( E. y A. x ph -> E. y E. x ps ) ) $=
 ( wi wex wal 19.35 biimpi aleximi ) ABECFZACGZBCFZDKLMEABCHIJ $.
 19.30 $p |- ( A. x ( ph \/ ps ) -> ( A. x ph \/ E. x ps ) ) $=
 ( wo wal wex wn exnal pm2.53 aleximi biimtrrid orrd ) ABDZCEZACEZBCFZOGAGZC
 FNPACHMQBCABIJKL $.
 19.43 $p |- ( E. x ( ph \/ ps ) <-> ( E. x ph \/ E. x ps ) ) $=
 ( wo wex wn wi wal df-or exbii 19.35 alnex imbi1i 3bitri bitr4i ) ABDZCEZAC
 EZFZBCEZGZRTDQAFZBGZCEUBCHZTGUAPUCCABIJUBBCKUDSTACLMNRTIO $.
 $( (New usage is discouraged.) $) 
 19.43OLD $p |- ( E. x ( ph \/ ps ) <-> ( E. x ph \/ E. x ps ) ) $=
 ( wo wn wal wex wa ioran albii 19.26 alnex anbi12i 3bitri notbii df-ex oran
 3bitr4i ) ABDZEZCFZEACGZEZBCGZEZHZESCGUBUDDUAUFUAAEZBEZHZCFUGCFZUHCFZHUFTUI
 CABIJUGUHCKUJUCUKUEACLBCLMNOSCPUBUDQR $.
 19.33 $p |- ( ( A. x ph \/ A. x ps ) -> A. x ( ph \/ ps ) ) $=
 ( wal wo orc alimi olc jaoi ) ACDABEZCDBCDAJCABFGBJCBAHGI $.
 19.33b $p |- ( -. ( E. x ph /\ E. x ps ) ->
 ( A. x ( ph \/ ps ) <-> ( A. x ph \/ A. x ps ) ) ) $=
 ( wex wa wn wo wal wi ianor alnex pm2.53 al2imi biimtrrid olc syl6com 19.30
 orcomd ord orc jaoi sylbi 19.33 impbid1 ) ACDZBCDZEFZABGZCHZACHZBCHZGZUGUEF
 ZUFFZGUIULIZUEUFJUMUOUNUIUMUKULUMAFZCHUIUKACKUHUPBCABLMNUKUJOPUIUNUJULUIUFU
 JUIUJUFABCQRSUJUKTPUAUBABCUCUD $.
 19.40 $p |- ( E. x ( ph /\ ps ) -> ( E. x ph /\ E. x ps ) ) $=
 ( wa wex exsimpl exsimpr jca ) ABDCEACEBCEABCFABCGH $.
 19.40-2 $p |- ( E. x E. y ( ph /\ ps ) ->
 ( E. x E. y ph /\ E. x E. y ps ) ) $=
 ( wa wex 19.40 eximi syl ) ABEDFZCFADFZBDFZEZCFKCFLCFEJMCABDGHKLCGI $.
 19.40b $p |- ( ( A. x ph \/ A. x ps ) ->
 ( ( E. x ph /\ E. x ps ) <-> E. x ( ph /\ ps ) ) ) $=
 ( wal wo wex wa wi pm3.21 aleximi pm3.2 jaoa orcoms 19.40 impbid1 ) ACDZBCD
 ZEACFZBCFZGZABGZCFZQPTUBHQRUBPSBAUACBAIJABUACABKJLMABCNO $.
 albiim $p |- ( A. x ( ph <-> ps ) <->
 ( A. x ( ph -> ps ) /\ A. x ( ps -> ph ) ) ) $=
 ( wb wal wi wa dfbi2 albii 19.26 bitri ) ABDZCEABFZBAFZGZCEMCENCEGLOCABHIMN
 CJK $.
 2albiim $p |- ( A. x A. y ( ph <-> ps ) <->
 ( A. x A. y ( ph -> ps ) /\ A. x A. y ( ps -> ph ) ) ) $=
 ( wb wal wi wa albiim albii 19.26 bitri ) ABEDFZCFABGDFZBAGDFZHZCFNCFOCFHMP
 CABDIJNOCKL $.
 exintrbi $p |- ( A. x ( ph -> ps ) -> ( E. x ph <-> E. x ( ph /\ ps ) ) ) $=
 ( wi wa abai rbaibr alexbii ) ABDZAABEZCJAIABFGH $.
 exintr $p |- ( A. x ( ph -> ps ) -> ( E. x ph -> E. x ( ph /\ ps ) ) ) $=
 ( wi wa ancl aleximi ) ABDAABECABFG $.
 alsyl $p |- ( ( A. x ( ph -> ps ) /\ A. x ( ps -> ch ) ) ->
 A. x ( ph -> ch ) ) $=
 ( wi pm3.33 alanimi ) ABEBCEACEDABCFG $.
 ${
 nfimd.1 $e |- ( ph -> F/ x ps ) $.
 nfimd.2 $e |- ( ph -> F/ x ch ) $.
 nfimd $p |- ( ph -> F/ x ( ps -> ch ) ) $=
 ( wi wex wal 19.35 biimpi nfrd imim12d 19.38 syl56 nfd ) ABCGZDQDHZBDIZCD
 HZGZABDHZCDIZGQDIRUABCDJKAUBSTUCABDELACDFLMBCDNOP $.
 $}
 nfimt $p |- ( ( F/ x ph /\ F/ x ps ) -> F/ x ( ph -> ps ) ) $=
 ( wnf wa simpl simpr nfimd ) ACDZBCDZEABCIJFIJGH $.
 ${
 nfim.1 $e |- F/ x ph $.
 nfim.2 $e |- F/ x ps $.
 nfim $p |- F/ x ( ph -> ps ) $=
 ( wnf wi nfimt mp2an ) ACFBCFABGCFDEABCHI $.
 $}
 ${
 nfand.1 $e |- ( ph -> F/ x ps ) $.
 nfand.2 $e |- ( ph -> F/ x ch ) $.
 nfand $p |- ( ph -> F/ x ( ps /\ ch ) ) $=
 ( wa wn wi df-an nfnd nfimd nfxfrd ) BCGBCHZIZHADBCJAODABNDEACDFKLKM $.
 nfand.3 $e |- ( ph -> F/ x th ) $.
 nf3and $p |- ( ph -> F/ x ( ps /\ ch /\ th ) ) $=
 ( w3a wa df-3an nfand nfxfrd ) BCDIBCJZDJAEBCDKANDEABCEFGLHLM $.
 $}
 ${
 nfan.1 $e |- F/ x ph $.
 nfan.2 $e |- F/ x ps $.
 nfan $p |- F/ x ( ph /\ ps ) $=
 ( wa wnf wtru a1i nfand mptru ) ABFCGHABCACGHDIBCGHEIJK $.
 nfnan $p |- F/ x ( ph -/\ ps ) $=
 ( wnan wa wn df-nan nfan nfn nfxfr ) ABFABGZHCABIMCABCDEJKL $.
 nfan.3 $e |- F/ x ch $.
 nf3an $p |- F/ x ( ph /\ ps /\ ch ) $=
 ( w3a wa df-3an nfan nfxfr ) ABCHABIZCIDABCJMCDABDEFKGKL $.
 $}
 ${
 nfbid.1 $e |- ( ph -> F/ x ps ) $.
 nfbid.2 $e |- ( ph -> F/ x ch ) $.
 nfbid $p |- ( ph -> F/ x ( ps <-> ch ) ) $=
 ( wb wi wa dfbi2 nfimd nfand nfxfrd ) BCGBCHZCBHZIADBCJANODABCDEFKACBDFEK
 LM $.
 $}
 ${
 nf.1 $e |- F/ x ph $.
 nf.2 $e |- F/ x ps $.
 nfbi $p |- F/ x ( ph <-> ps ) $=
 ( wb wnf wtru a1i nfbid mptru ) ABFCGHABCACGHDIBCGHEIJK $.
 nfor $p |- F/ x ( ph \/ ps ) $=
 ( wo wn wi df-or nfn nfim nfxfr ) ABFAGZBHCABIMBCACDJEKL $.
 nf.3 $e |- F/ x ch $.
 nf3or $p |- F/ x ( ph \/ ps \/ ch ) $=
 ( w3o wo df-3or nfor nfxfr ) ABCHABIZCIDABCJMCDABDEFKGKL $.
 $}
 empty $p |- ( -. E. x T. <-> A. x F. ) $=
 ( wfal wal wtru wn wex df-fal albii alnex bitr2i ) BACDEZACDAFEBKAGHDAIJ $.
 emptyex $p |- ( -. E. x T. -> -. E. x ph ) $=
 ( wex wtru trud eximi con3i ) ABCDBCADBAEFG $.
 emptyal $p |- ( -. E. x T. -> A. x ph ) $=
 ( wtru wex wn wal emptyex alex sylibr ) CBDEAEZBDEABFJBGABHI $.
 emptynf $p |- ( -. E. x T. -> F/ x ph ) $=
 ( wtru wex wn wal wnf emptyal nftht syl ) CBDEABFABGABHABIJ $.
 ${
 $d x ph $.
 ax-5 $a |- ( ph -> A. x ph ) $.
 $}
 ${
 $d x ps $.
 ax5d $p |- ( ph -> ( ps -> A. x ps ) ) $=
 ( wal wi ax-5 a1i ) BBCDEABCFG $.
 $}
 ${
 $d x ph $.
 ax5e $p |- ( E. x ph -> ph ) $=
 ( wex wi wn wal ax-5 eximal mpbir ) ABCADAEZJBFDJBGAABHI $.
 $}
 ${
 $d x ps $.
 ax5ed $p |- ( ph -> ( E. x ps -> ps ) ) $=
 ( wex wi ax5e a1i ) BCDBEABCFG $.
 $}
 ${
 $d x ph $.
 ax5ea $p |- ( E. x ph -> A. x ph ) $=
 ( wex wal ax5e ax-5 syl ) ABCAABDABEABFG $.
 $}
 ${
 $d x ph $.
 nfv $p |- F/ x ph $=
 ( ax5ea nfi ) ABABCD $.
 $}
 ${
 $d x ps $.
 nfvd $p |- ( ph -> F/ x ps ) $=
 ( wnf nfv a1i ) BCDABCEF $.
 $}
 ${
 $d x ph $.
 alimdv.1 $e |- ( ph -> ( ps -> ch ) ) $.
 alimdv $p |- ( ph -> ( A. x ps -> A. x ch ) ) $=
 ( ax-5 alimdh ) ABCDADFEG $.
 eximdv $p |- ( ph -> ( E. x ps -> E. x ch ) ) $=
 ( ax-5 eximdh ) ABCDADFEG $.
 $}
 ${
 $d x ph $. $d y ph $.
 2alimdv.1 $e |- ( ph -> ( ps -> ch ) ) $.
 2alimdv $p |- ( ph -> ( A. x A. y ps -> A. x A. y ch ) ) $=
 ( wal alimdv ) ABEGCEGDABCEFHH $.
 2eximdv $p |- ( ph -> ( E. x E. y ps -> E. x E. y ch ) ) $=
 ( wex eximdv ) ABEGCEGDABCEFHH $.
 $}
 ${
 $d x ph $.
 albidv.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 albidv $p |- ( ph -> ( A. x ps <-> A. x ch ) ) $=
 ( ax-5 albidh ) ABCDADFEG $.
 exbidv $p |- ( ph -> ( E. x ps <-> E. x ch ) ) $=
 ( ax-5 exbidh ) ABCDADFEG $.
 nfbidv $p |- ( ph -> ( F/ x ps <-> F/ x ch ) ) $=
 ( wex wal wi wnf exbidv albidv imbi12d df-nf 3bitr4g ) ABDFZBDGZHCDFZCDGZ
 HBDICDIAOQPRABCDEJABCDEKLBDMCDMN $.
 $}
 ${
 $d x ph $. $d y ph $.
 2albidv.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 2albidv $p |- ( ph -> ( A. x A. y ps <-> A. x A. y ch ) ) $=
 ( wal albidv ) ABEGCEGDABCEFHH $.
 2exbidv $p |- ( ph -> ( E. x E. y ps <-> E. x E. y ch ) ) $=
 ( wex exbidv ) ABEGCEGDABCEFHH $.
 $}
 ${
 $d x ph $. $d y ph $. $d z ph $.
 3exbidv.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 3exbidv $p |- ( ph -> ( E. x E. y E. z ps <-> E. x E. y E. z ch ) ) $=
 ( wex exbidv 2exbidv ) ABFHCFHDEABCFGIJ $.
 $}
 ${
 $d x ph $. $d y ph $. $d z ph $. $d w ph $.
 4exbidv.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 4exbidv $p |- ( ph ->
 ( E. x E. y E. z E. w ps <-> E. x E. y E. z E. w ch ) ) $=
 ( wex 2exbidv ) ABGIFICGIFIDEABCFGHJJ $.
 $}
 ${
 $d x ph $.
 alrimiv.1 $e |- ( ph -> ps ) $.
 alrimiv $p |- ( ph -> A. x ps ) $=
 ( ax-5 alrimih ) ABCACEDF $.
 $}
 ${
 $d x ph $. $d y ph $.
 alrimivv.1 $e |- ( ph -> ps ) $.
 alrimivv $p |- ( ph -> A. x A. y ps ) $=
 ( wal alrimiv ) ABDFCABDEGG $.
 $}
 ${
 $d x ph $. $d x ps $.
 alrimdv.1 $e |- ( ph -> ( ps -> ch ) ) $.
 alrimdv $p |- ( ph -> ( ps -> A. x ch ) ) $=
 ( ax-5 alrimdh ) ABCDADFBDFEG $.
 $}
 ${
 $d x ps $.
 exlimiv.1 $e |- ( ph -> ps ) $.
 exlimiv $p |- ( E. x ph -> ps ) $=
 ( wex eximi ax5e syl ) ACEBCEBABCDFBCGH $.
 exlimiiv.2 $e |- E. x ph $.
 exlimiiv $p |- ps $=
 ( wex exlimiv ax-mp ) ACFBEABCDGH $.
 $}
 ${
 $d x ps $. $d y ps $.
 exlimivv.1 $e |- ( ph -> ps ) $.
 exlimivv $p |- ( E. x E. y ph -> ps ) $=
 ( wex exlimiv ) ADFBCABDEGG $.
 $}
 ${
 $d x ch $. $d x ph $.
 exlimdv.1 $e |- ( ph -> ( ps -> ch ) ) $.
 exlimdv $p |- ( ph -> ( E. x ps -> ch ) ) $=
 ( wex eximdv ax5e syl6 ) ABDFCDFCABCDEGCDHI $.
 $}
 ${
 $d x ch $. $d x ph $. $d y ch $. $d y ph $.
 exlimdvv.1 $e |- ( ph -> ( ps -> ch ) ) $.
 exlimdvv $p |- ( ph -> ( E. x E. y ps -> ch ) ) $=
 ( wex exlimdv ) ABEGCDABCEFHH $.
 $}
 ${
 $d x ch $. $d x ph $.
 exlimddv.1 $e |- ( ph -> E. x ps ) $.
 exlimddv.2 $e |- ( ( ph /\ ps ) -> ch ) $.
 exlimddv $p |- ( ph -> ch ) $=
 ( wex ex exlimdv mpd ) ABDGCEABCDABCFHIJ $.
 $}
 ${
 $d x ph $.
 nexdv.1 $e |- ( ph -> -. ps ) $.
 nexdv $p |- ( ph -> -. E. x ps ) $=
 ( ax-5 nexdh ) ABCACEDF $.
 $}
 ${
 $d x ph $. $d y ph $.
 2ax5 $p |- ( ph -> A. x A. y ph ) $=
 ( id alrimivv ) AABCADE $.
 $}
 ${
 $d x ph $.
 stdpc5v $p |- ( A. x ( ph -> ps ) -> ( ph -> A. x ps ) ) $=
 ( wal wi ax-5 alim syl5 ) AACDABECDBCDACFABCGH $.
 19.21v $p |- ( A. x ( ph -> ps ) <-> ( ph -> A. x ps ) ) $=
 ( wi wal stdpc5v wex ax5e imim1i 19.38 syl impbii ) ABDCEZABCEZDZABCFOACG
 ZNDMPANACHIABCJKL $.
 $}
 ${
 $d x ph $.
 19.32v $p |- ( A. x ( ph \/ ps ) <-> ( ph \/ A. x ps ) ) $=
 ( wn wi wal wo 19.21v df-or albii 3bitr4i ) ADZBEZCFLBCFZEABGZCFANGLBCHOM
 CABIJANIK $.
 $}
 ${
 $d x ps $.
 19.31v $p |- ( A. x ( ph \/ ps ) <-> ( A. x ph \/ ps ) ) $=
 ( wo wal 19.32v orcom albii 3bitr4i ) BADZCEBACEZDABDZCEKBDBACFLJCABGHKBG
 I $.
 $}
 ${
 $d x ps $.
 19.23v $p |- ( A. x ( ph -> ps ) <-> ( E. x ph -> ps ) ) $=
 ( wi wal wex exim ax5e syl6 ax-5 imim2i 19.38 syl impbii ) ABDCEZACFZBDZO
 PBCFBABCGBCHIQPBCEZDOBRPBCJKABCLMN $.
 $}
 ${
 $d x ps $. $d y ps $.
 19.23vv $p |- ( A. x A. y ( ph -> ps ) <-> ( E. x E. y ph -> ps ) ) $=
 ( wi wal wex 19.23v albii bitri ) ABEDFZCFADGZBEZCFLCGBEKMCABDHILBCHJ $.
 $}
 ${
 $d ph y $. $d ps x $. $d x y $.
 pm11.53v $p |- ( A. x A. y ( ph -> ps ) <-> ( E. x ph -> A. y ps ) ) $=
 ( wi wal wex 19.21v albii 19.23v bitri ) ABEDFZCFABDFZEZCFACGMELNCABDHIAM
 CJK $.
 $}
 ${
 $d x ps $.
 19.36imv $p |- ( E. x ( ph -> ps ) -> ( A. x ph -> ps ) ) $=
 ( wal wi wex pm2.27 aleximi ax5e syl6com ) ACDABEZCFBCFBAKBCABGHBCIJ $.
 $}
 ${
 $d x ps $.
 19.36iv.1 $e |- E. x ( ph -> ps ) $.
 19.36iv $p |- ( A. x ph -> ps ) $=
 ( wi wex wal 19.36imv ax-mp ) ABECFACGBEDABCHI $.
 $}
 ${
 $d x ph $.
 19.37imv $p |- ( E. x ( ph -> ps ) -> ( ph -> E. x ps ) ) $=
 ( wal wi wex ax-5 19.35 biimpi syl5 ) AACDZABECFZBCFZACGLKMEABCHIJ $.
 $}
 ${
 $d x ph $.
 19.37iv.1 $e |- E. x ( ph -> ps ) $.
 19.37iv $p |- ( ph -> E. x ps ) $=
 ( wi wex 19.37imv ax-mp ) ABECFABCFEDABCGH $.
 $}
 ${
 $d x ps $.
 19.41v $p |- ( E. x ( ph /\ ps ) <-> ( E. x ph /\ ps ) ) $=
 ( wa wex 19.40 ax5e anim2i syl pm3.21 eximdv impcom impbii ) ABDZCEZACEZB
 DZOPBCEZDQABCFRBPBCGHIBPOBANCBAJKLM $.
 $}
 ${
 $d x ps $. $d y ps $.
 19.41vv $p |- ( E. x E. y ( ph /\ ps ) <-> ( E. x E. y ph /\ ps ) ) $=
 ( wa wex 19.41v exbii bitri ) ABEDFZCFADFZBEZCFKCFBEJLCABDGHKBCGI $.
 $}
 ${
 $d x ps $. $d y ps $. $d z ps $.
 19.41vvv $p |- ( E. x E. y E. z ( ph /\ ps ) <->
 ( E. x E. y E. z ph /\ ps ) ) $=
 ( wa wex 19.41vv exbii 19.41v bitri ) ABFEGDGZCGAEGDGZBFZCGMCGBFLNCABDEHI
 MBCJK $.
 $}
 ${
 $d w ps $. $d x ps $. $d y ps $. $d z ps $.
 19.41vvvv $p |- ( E. w E. x E. y E. z ( ph /\ ps ) <->
 ( E. w E. x E. y E. z ph /\ ps ) ) $=
 ( wa wex 19.41vvv exbii 19.41v bitri ) ABGEHDHCHZFHAEHDHCHZBGZFHNFHBGMOFA
 BCDEIJNBFKL $.
 $}
 ${
 $d x ph $.
 19.42v $p |- ( E. x ( ph /\ ps ) <-> ( ph /\ E. x ps ) ) $=
 ( wa wex 19.41v exancom ancom 3bitr4i ) BADCEBCEZADABDCEAJDBACFABCGAJHI
 $.
 $}
 ${
 $d y ph $.
 exdistr $p |- ( E. x E. y ( ph /\ ps ) <-> E. x ( ph /\ E. y ps ) ) $=
 ( wa wex 19.42v exbii ) ABEDFABDFECABDGH $.
 $}
 ${
 $d y ph $. $d x ps $. $d x y $.
 exdistrv $p |- ( E. x E. y ( ph /\ ps ) <-> ( E. x ph /\ E. y ps ) ) $=
 ( wa wex exdistr 19.41v bitri ) ABEDFCFABDFZECFACFJEABCDGAJCHI $.
 $}
 ${
 $d w ph $. $d z ph $. $d y ps $. $d x ps $. $d w y $. $d y z $.
 $d w x $. $d x z $.
 4exdistrv $p |- ( E. x E. z E. y E. w ( ph /\ ps ) <->
 ( E. x E. y ph /\ E. z E. w ps ) ) $=
 ( wa wex exdistrv 2exbii bitri ) ABGFHDHZEHCHADHZBFHZGZEHCHMCHNEHGLOCEABD
 FIJMNCEIK $.
 $}
 ${
 $d x ph $. $d y ph $.
 19.42vv $p |- ( E. x E. y ( ph /\ ps ) <-> ( ph /\ E. x E. y ps ) ) $=
 ( wa wex exdistr 19.42v bitri ) ABEDFCFABDFZECFAJCFEABCDGAJCHI $.
 $}
 ${
 $d y ph $. $d z ph $.
 exdistr2 $p |- ( E. x E. y E. z ( ph /\ ps ) <->
 E. x ( ph /\ E. y E. z ps ) ) $=
 ( wa wex 19.42vv exbii ) ABFEGDGABEGDGFCABDEHI $.
 $}
 ${
 $d x ph $. $d y ph $. $d z ph $.
 19.42vvv $p |- ( E. x E. y E. z ( ph /\ ps )
 <-> ( ph /\ E. x E. y E. z ps ) ) $=
 ( wa wex exdistr2 19.42v bitri ) ABFEGDGCGABEGDGZFCGAKCGFABCDEHAKCIJ $.
 $}
 ${
 $d y ph $. $d z ph $. $d z ps $.
 3exdistr $p |- ( E. x E. y E. z ( ph /\ ps /\ ch ) <->
 E. x ( ph /\ E. y ( ps /\ E. z ch ) ) ) $=
 ( w3a wex wa 3anass 2exbii 19.42vv exdistr anbi2i 3bitri exbii ) ABCGZFHE
 HZABCFHIEHZIZDRABCIZIZFHEHAUAFHEHZITQUBEFABCJKAUAEFLUCSABCEFMNOP $.
 $}
 ${
 $d y ph $. $d z ph $. $d w ph $. $d z ps $. $d w ps $. $d w ch $.
 4exdistr $p |- ( E. x E. y E. z E. w ( ( ph /\ ps ) /\ ( ch /\ th ) ) <->
 E. x ( ph /\ E. y ( ps /\ E. z ( ch /\ E. w th ) ) ) ) $=
 ( wa wex w3a 19.42v anbi2i df-3an 3bitr4i 3exbii 3exdistr bitri ) ABIZCDI
 ZIHJZGJFJEJABCDHJIZKZGJFJEJABUBGJIFJIEJUAUCEFGSTHJZISUBIUAUCUDUBSCDHLMSTH
 LABUBNOPABUBEFGQR $.
 $}
 weq $p wff x = y $=
 ( cv wceq ) ACBCD $.
 ${
 speimfw.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 speimfw $p |- ( -. A. x -. x = y -> ( A. x ph -> E. x ps ) ) $=
 ( weq wn wal wex df-ex biimpri com12 aleximi syl5com ) CDFZGCHGZOCIZACHBC
 IQPOCJKAOBCOABELMN $.
 $( (New usage is discouraged.) $) 
 speimfwALT $p |- ( -. A. x -. x = y -> ( A. x ph -> E. x ps ) ) $=
 ( weq wex wi wn wal eximi df-ex 19.35 3imtr3i ) CDFZCGABHZCGOICJIACJBCGHO
 PCEKOCLABCMN $.
 $}
 ${
 spimfw.1 $e |- ( -. ps -> A. x -. ps ) $.
 spimfw.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimfw $p |- ( -. A. x -. x = y -> ( A. x ph -> ps ) ) $=
 ( weq wn wal wex speimfw df-ex con1i sylbi syl6 ) CDGHCIHACIBCJZBABCDFKPB
 HCIZHBBCLBQEMNO $.
 $}
 ${
 ax12i.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 ax12i.2 $e |- ( ps -> A. x ps ) $.
 ax12i $p |- ( x = y -> ( ph -> A. x ( x = y -> ph ) ) ) $=
 ( weq wi wal biimprcd alrimih biimtrdi ) CDGZABMAHZCIEBNCFMABEJKL $.
 $}
 $( (New usage is discouraged.) $) 
 ax-6 $a |- -. A. x -. x = y $.
 ${
 $d x y $.
 ax6v $p |- -. A. x -. x = y $=
 ( ax-6 ) ABC $.
 $}
 ${
 $d x y $.
 ax6ev $p |- E. x x = y $=
 ( weq wex wn wal ax6v df-ex mpbir ) ABCZADJEAFEABGJAHI $.
 $}
 ${
 $d x y $.
 spimw.1 $e |- ( -. ps -> A. x -. ps ) $.
 spimw.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimw $p |- ( A. x ph -> ps ) $=
 ( weq wn wal wi ax6v spimfw ax-mp ) CDGHCIHACIBJCDKABCDEFLM $.
 $}
 ${
 $d x y $.
 spimew.1 $e |- ( ph -> A. x ph ) $.
 spimew.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimew $p |- ( ph -> E. x ps ) $=
 ( weq wn wal wex ax6v speimfw mpsyl ) CDGHCIHAACIBCJCDKEABCDFLM $.
 $}
 ${
 $d x y $.
 speiv.1 $e |- ( x = y -> ( ps -> ph ) ) $.
 speiv.2 $e |- ps $.
 speiv $p |- E. x ph $=
 ( wex hbth spimew ax-mp ) BACGFBACDBCFHEIJ $.
 $}
 ${
 $d x y $.
 speivw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 speivw.2 $e |- ps $.
 speivw $p |- E. x ph $=
 ( weq biimprd speiv ) ABCDCDGABEHFI $.
 $}
 ${
 $d x y $.
 exgen.1 $e |- ph $.
 exgen $p |- E. x ph $=
 ( vy weq idd speiv ) AABDBDEAFCG $.
 $}
 extru $p |- E. x T. $=
 ( wtru tru exgen ) BACD $.
 19.2 $p |- ( A. x ph -> E. x ph ) $=
 ( wi id exgen 19.35i ) AABAACBADEF $.
 ${
 19.2d.1 $e |- ( ph -> A. x ps ) $.
 19.2d $p |- ( ph -> E. x ps ) $=
 ( wal wex 19.2 syl ) ABCEBCFDBCGH $.
 $}
 ${
 19.8w.1 $e |- ( ph -> A. x ph ) $.
 19.8w $p |- ( ph -> E. x ph ) $=
 ( 19.2d ) AABCD $.
 $}
 ${
 $d x y $. $d y ph $.
 spnfw.1 $e |- ( -. ph -> A. x -. ph ) $.
 spnfw $p |- ( A. x ph -> ph ) $=
 ( vy weq idd spimw ) AABDCBDEAFG $.
 $}
 ${
 spfalw.1 $e |- -. ph $.
 spfalw $p |- ( A. x ph -> ph ) $=
 ( wn hbth spnfw ) ABADBCEF $.
 $}
 ${
 $d x ph $.
 spvw $p |- ( A. x ph -> ph ) $=
 ( wn ax-5 spnfw ) ABACBDE $.
 19.3v $p |- ( A. x ph <-> ph ) $=
 ( wal spvw ax-5 impbii ) ABCAABDABEF $.
 19.8v $p |- ( ph -> E. x ph ) $=
 ( ax-5 19.8w ) ABABCD $.
 19.9v $p |- ( E. x ph <-> ph ) $=
 ( wex ax5e 19.8v impbii ) ABCAABDABEF $.
 $}
 ${
 $d x y $. $d x ph $.
 spimevw.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimevw $p |- ( ph -> E. x ps ) $=
 ( ax-5 spimew ) ABCDACFEG $.
 $}
 ${
 $d x y $. $d x ps $.
 spimvw.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimvw $p |- ( A. x ph -> ps ) $=
 ( wn ax-5 spimw ) ABCDBFCGEH $.
 $}
 ${
 $d x y ps $.
 spsv.1 $e |- ( ph -> ps ) $.
 spsv $p |- ( A. x ph -> ps ) $=
 ( vy wi weq a1i spimvw ) ABCEABFCEGDHI $.
 $}
 ${
 $d x y $. $d x ps $.
 spvv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 spvv $p |- ( A. x ph -> ps ) $=
 ( weq biimpd spimvw ) ABCDCDFABEGH $.
 $}
 ${
 $d x y $. $d x ps $.
 chvarvv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 chvarvv.2 $e |- ph $.
 chvarvv $p |- ps $=
 ( spvv mpg ) ABCABCDEGFH $.
 $}
 19.39 $p |- ( ( E. x ph -> E. x ps ) -> E. x ( ph -> ps ) ) $=
 ( wex wi wal 19.2 imim1i 19.35 sylibr ) ACDZBCDZEACFZLEABECDMKLACGHABCIJ $.
 19.24 $p |- ( ( A. x ph -> A. x ps ) -> E. x ( ph -> ps ) ) $=
 ( wal wi wex 19.2 imim2i 19.35 sylibr ) ACDZBCDZEKBCFZEABECFLMKBCGHABCIJ $.
 19.34 $p |- ( ( A. x ph \/ E. x ps ) -> E. x ( ph \/ ps ) ) $=
 ( wal wex wo 19.2 orim1i 19.43 sylibr ) ACDZBCEZFACEZLFABFCEKMLACGHABCIJ $.
 ${
 $d x ps $.
 19.36v $p |- ( E. x ( ph -> ps ) <-> ( A. x ph -> ps ) ) $=
 ( wi wex wal 19.35 19.9v imbi2i bitri ) ABDCEACFZBCEZDKBDABCGLBKBCHIJ $.
 $}
 ${
 $d x ps $. $d y ph $. $d x y $.
 19.12vvv $p |- ( E. x A. y ( ph -> ps ) <-> A. y E. x ( ph -> ps ) ) $=
 ( wi wal wex 19.21v exbii 19.36v albii bitr2i 3bitri ) ABEZDFZCGABDFZEZCG
 ACFZPEZNCGZDFZOQCABDHIAPCJUARBEZDFSTUBDABCJKRBDHLM $.
 $}
 ${
 $d x ps $.
 19.27v $p |- ( A. x ( ph /\ ps ) <-> ( A. x ph /\ ps ) ) $=
 ( wa wal 19.26 19.3v anbi2i bitri ) ABDCEACEZBCEZDJBDABCFKBJBCGHI $.
 $}
 ${
 $d x ph $.
 19.28v $p |- ( A. x ( ph /\ ps ) <-> ( ph /\ A. x ps ) ) $=
 ( wa wal 19.26 19.3v bianbi ) ABDCEACEBCEAABCFACGH $.
 $}
 ${
 $d x ph $.
 19.37v $p |- ( E. x ( ph -> ps ) <-> ( ph -> E. x ps ) ) $=
 ( wi wex wal 19.35 19.3v imbi1i bitri ) ABDCEACFZBCEZDALDABCGKALACHIJ $.
 $}
 ${
 $d x ps $.
 19.44v $p |- ( E. x ( ph \/ ps ) <-> ( E. x ph \/ ps ) ) $=
 ( wo wex 19.43 19.9v orbi2i bitri ) ABDCEACEZBCEZDJBDABCFKBJBCGHI $.
 $}
 ${
 $d x ph $.
 19.45v $p |- ( E. x ( ph \/ ps ) <-> ( ph \/ E. x ps ) ) $=
 ( wo wex 19.43 19.9v orbi1i bitri ) ABDCEACEZBCEZDAKDABCFJAKACGHI $.
 $}
 ${
 $d x y $.
 equs4v $p |- ( A. x ( x = y -> ph ) -> E. x ( x = y /\ ph ) ) $=
 ( weq wi wal wex wa ax6ev exintr mpi ) BCDZAEBFLBGLAHBGBCILABJK $.
 $}
 ${
 $d x y $.
 alequexv $p |- ( A. x ( x = y -> ph ) -> E. x ph ) $=
 ( weq wi wal wex ax6ev exim mpi ) BCDZAEBFKBGABGBCHKABIJ $.
 $}
 ${
 $d x y $. $d y ph $.
 exsbim $p |- ( E. y A. x ( x = y -> ph ) -> E. x ph ) $=
 ( weq wi wal wex alequexv exlimiv ) BCDAEBFABGCABCHI $.
 $}
 ${
 $d x y $. $d x ph $.
 equsv $p |- ( A. x ( x = y -> ph ) <-> ph ) $=
 ( weq wi wal wex 19.23v ax6ev a1bi bitr4i ) BCDZAEBFLBGZAEALABHMABCIJK $.
 $}
 ${
 $d x y $. $d x ps $.
 equsalvw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 equsalvw $p |- ( A. x ( x = y -> ph ) <-> ps ) $=
 ( weq wi wal pm5.74i albii equsv bitri ) CDFZAGZCHMBGZCHBNOCMABEIJBCDKL
 $.
 equsexvw $p |- ( E. x ( x = y /\ ph ) <-> ps ) $=
 ( weq wa wex wn wi wal alinexa notbid equsalvw bitr3i con4bii ) CDFZAGCHZ
 BRIQAIZJCKBIZQACLSTCDQABEMNOP $.
 $}
 ${
 $d x y $.
 cbvaliw.1 $e |- ( A. x ph -> A. y A. x ph ) $.
 cbvaliw.2 $e |- ( -. ps -> A. x -. ps ) $.
 cbvaliw.3 $e |- ( x = y -> ( ph -> ps ) ) $.
 cbvaliw $p |- ( A. x ph -> A. y ps ) $=
 ( wal spimw alrimih ) ACHBDEABCDFGIJ $.
 $}
 ${
 $d x y $. $d x ps $. $d y ph $.
 cbvalivw.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 cbvalivw $p |- ( A. x ph -> A. y ps ) $=
 ( wal spimvw alrimiv ) ACFBDABCDEGH $.
 $}
 $( (New usage is discouraged.) $) 
 ax-7 $a |- ( x = y -> ( x = z -> y = z ) ) $.
 ${
 $d x y $.
 $( (New usage is discouraged.) $) 
 ax7v $p |- ( x = y -> ( x = z -> y = z ) ) $=
 ( ax-7 ) ABCD $.
 $}
 ${
 $d x y $. $d x z $.
 ax7v1 $p |- ( x = y -> ( x = z -> y = z ) ) $=
 ( ax7v ) ABCD $.
 $}
 ${
 $d x y $. $d y z $.
 ax7v2 $p |- ( x = y -> ( x = z -> y = z ) ) $=
 ( ax7v ) ABCD $.
 $}
 ${
 $d x y $.
 equid $p |- x = x $=
 ( vy weq ax7v1 pm2.43i ax6ev exlimiiv ) BACZAACZBHIBAADEBAFG $.
 $}
 nfequid $p |- F/ y x = x $=
 ( weq equid nfth ) AACBADE $.
 ${
 $d x y $.
 equcomiv $p |- ( x = y -> y = x ) $=
 ( weq equid ax7v2 mpi ) ABCAACBACADABAEF $.
 $}
 ${
 $d x y $.
 ax6evr $p |- E. x y = x $=
 ( weq ax6ev equcomiv eximii ) ABCBACAABDABEF $.
 $}
 ${
 $d t x $. $d t y $. $d t z $.
 ax7 $p |- ( x = y -> ( x = z -> y = z ) ) $=
 ( vt weq wa wi ax7v2 ax7v1 imp a1i syl2and ax6evr exlimiiv ex ) ABEZACEZB
 CEZADEZPQFRGDSPDBEZQDCEZRADBHADCHTUAFRGSTUARDBCIJKLDAMNO $.
 $}
 equcomi $p |- ( x = y -> y = x ) $=
 ( weq equid ax7 mpi ) ABCAACBACADABAEF $.
 equcom $p |- ( x = y <-> y = x ) $=
 ( weq equcomi impbii ) ABCBACABDBADE $.
 ${
 equcomd.1 $e |- ( ph -> x = y ) $.
 equcomd $p |- ( ph -> y = x ) $=
 ( weq equcom sylib ) ABCECBEDBCFG $.
 $}
 ${
 equcoms.1 $e |- ( x = y -> ph ) $.
 equcoms $p |- ( y = x -> ph ) $=
 ( weq equcomi syl ) CBEBCEACBFDG $.
 $}
 equtr $p |- ( x = y -> ( y = z -> x = z ) ) $=
 ( weq wi ax7 equcoms ) BCDACDEBABACFG $.
 equtrr $p |- ( x = y -> ( z = x -> z = y ) ) $=
 ( weq equtr com12 ) CADABDCBDCABEF $.
 equeuclr $p |- ( x = z -> ( y = z -> y = x ) ) $=
 ( weq wi equtrr equcoms ) BCDBADECACABFG $.
 equeucl $p |- ( x = z -> ( y = z -> x = y ) ) $=
 ( weq equeuclr com12 ) BCDACDABDBACEF $.
 equequ1 $p |- ( x = y -> ( x = z <-> y = z ) ) $=
 ( weq ax7 equtr impbid ) ABDACDBCDABCEABCFG $.
 equequ2 $p |- ( x = y -> ( z = x <-> z = y ) ) $=
 ( weq equtrr equeuclr impbid ) ABDCADCBDABCEACBFG $.
 equtr2 $p |- ( ( x = z /\ y = z ) -> x = y ) $=
 ( weq equeucl imp ) ACDBCDABDABCEF $.
 stdpc6 $p |- A. x x = x $=
 ( weq equid ax-gen ) AABAACD $.
 ${
 $d x z $. $d y z $.
 equvinv $p |- ( x = y <-> E. z ( z = x /\ z = y ) ) $=
 ( weq wa wex equequ1 equsexvw bicomi ) CADCBDZECFABDZJKCACABGHI $.
 equvinva $p |- ( x = y -> E. z ( x = z /\ y = z ) ) $=
 ( weq wex wa ax6evr equtr ancrd eximdv mpi ) ABDZBCDZCEACDZMFZCECBGLMOCLM
 NABCHIJK $.
 equvelv $p |- ( A. z ( z = x -> z = y ) <-> x = y ) $=
 ( weq equequ1 equsalvw ) CBDABDCACABEF $.
 $}
 ax13b $p |- ( ( -. x = y -> ( y = z -> ph ) )
 <-> ( -. x = y -> ( -. x = z -> ( y = z -> ph ) ) ) ) $=
 ( weq wn wi ax-1 equeuclr con3rr3 imim1d pm2.43 syl6 impbid2 pm5.74i ) BCEZ
 FZCDEZAGZBDEZFZSGZQSUBSUAHQUBRSGSQRUASRTPCBDIJKRALMNO $.
 ${
 $d x y $.
 spfw.1 $e |- ( -. ps -> A. x -. ps ) $.
 spfw.2 $e |- ( A. x ph -> A. y A. x ph ) $.
 spfw.3 $e |- ( -. ph -> A. y -. ph ) $.
 spfw.4 $e |- ( x = y -> ( ph <-> ps ) ) $.
 spfw $p |- ( A. x ph -> ph ) $=
 ( wal weq biimpd cbvaliw wi biimprd equcoms spimw syl ) ACIBDIAABCDFECDJZ
 ABHKLBADCGBAMCDRABHNOPQ $.
 $}
 ${
 $d x y $. $d x ps $. $d y ph $.
 spw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 spw $p |- ( A. x ph -> ph ) $=
 ( wn ax-5 wal spfw ) ABCDBFCGACHDGAFDGEI $.
 $}
 ${
 $d x y $.
 cbvalw.1 $e |- ( A. x ph -> A. y A. x ph ) $.
 cbvalw.2 $e |- ( -. ps -> A. x -. ps ) $.
 cbvalw.3 $e |- ( A. y ps -> A. x A. y ps ) $.
 cbvalw.4 $e |- ( -. ph -> A. y -. ph ) $.
 cbvalw.5 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbvalw $p |- ( A. x ph <-> A. y ps ) $=
 ( wal weq biimpd cbvaliw wi biimprd equcoms impbii ) ACJBDJABCDEFCDKZABIL
 MBADCGHBANCDRABIOPMQ $.
 $}
 ${
 $d x y $. $d x ps $. $d y ph $.
 cbvalvw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbvalvw $p |- ( A. x ph <-> A. y ps ) $=
 ( wal ax-5 wn cbvalw ) ABCDACFDGBHCGBDFCGAHDGEI $.
 cbvexvw $p |- ( E. x ph <-> E. y ps ) $=
 ( wn wal wex weq notbid cbvalvw notbii df-ex 3bitr4i ) AFZCGZFBFZDGZFACHB
 DHPROQCDCDIABEJKLACMBDMN $.
 $}
 ${
 $d ps y $. $d ch x $. $d ph x y $.
 cbvaldvaw.1 $e |- ( ( ph /\ x = y ) -> ( ps <-> ch ) ) $.
 cbvaldvaw $p |- ( ph -> ( A. x ps <-> A. y ch ) ) $=
 ( wal wi weq wb ancoms pm5.74da cbvalvw 19.21v 3bitr3i pm5.74ri ) ABDGZCE
 GZABHZDGACHZEGAQHARHSTDEDEIZABCAUABCJFKLMABDNACENOP $.
 cbvexdvaw $p |- ( ph -> ( E. x ps <-> E. y ch ) ) $=
 ( wex wn wal weq wa notbid cbvaldvaw alnex 3bitr3g con4bid ) ABDGZCEGZABH
 ZDICHZEIQHRHASTDEADEJKBCFLMBDNCENOP $.
 $}
 ${
 $d w z ph $. $d x y ps $. $d w x y z $.
 cbval2vw.1 $e |- ( ( x = z /\ y = w ) -> ( ph <-> ps ) ) $.
 cbval2vw $p |- ( A. x A. y ph <-> A. z A. w ps ) $=
 ( wal weq cbvaldvaw cbvalvw ) ADHBFHCECEIABDFGJK $.
 cbvex2vw $p |- ( E. x E. y ph <-> E. z E. w ps ) $=
 ( wex weq cbvexdvaw cbvexvw ) ADHBFHCECEIABDFGJK $.
 $}
 ${
 $v f $.
 $v g $.
 cbvex4vw.vf $f setvar f $.
 cbvex4vw.vg $f setvar g $.
 $d w z ch $. $d u v ph $. $d x y ps $. $d f g ps $. $d f g w z $.
 $d u v w x y z $.
 cbvex4vw.1 $e |- ( ( x = v /\ y = u ) -> ( ph <-> ps ) ) $.
 cbvex4vw.2 $e |- ( ( z = f /\ w = g ) -> ( ps <-> ch ) ) $.
 cbvex4vw $p |- ( E. x E. y E. z E. w ph <-> E. v E. u E. f E. g ch ) $=
 ( wex weq wa 2exbidv cbvex2vw 2exbii bitri ) AGNFNZENDNBGNFNZINHNCKNJNZIN
 HNUAUBDEHIDHOEIOPABFGLQRUBUCHIBCFGJKMRST $.
 $}
 ${
 $d y z $. $d x y $. $d z ph $. $d y ps $.
 alcomimw.1 $e |- ( y = z -> ( ph <-> ps ) ) $.
 alcomimw $p |- ( A. x A. y ph -> A. y A. x ph ) $=
 ( wal cbvalvw biimpi alimi ax-5 wi weq biimprd equcoms spimvw 2alimi 3syl
 ) ADGZCGBEGZCGZUADGACGDGSTCSTABDEFHIJUADKTADCBAEDBALDEDEMABFNOPQR $.
 $}
 ${
 $d ph z $. $d ps x $. $d x y $. $d x z $.
 excomimw.1 $e |- ( x = z -> ( ph <-> ps ) ) $.
 excomimw $p |- ( E. x E. y ph -> E. y E. x ph )
 $=
 ( wn wal wex weq notbid alcomimw con3i 2exnaln 3imtr4i ) AGZDHCHZGPCHDHZG
 ADICIACIDIRQPBGDCECEJABFKLMACDNADCNO $.
 $}
 ${
 $d ph z $. $d ph w $. $d ps x $. $d ch y $. $d x y $. $d y z $.
 $d w x $.
 alcomw.1 $e |- ( x = w -> ( ph <-> ps ) ) $.
 alcomw.2 $e |- ( y = z -> ( ph <-> ch ) ) $.
 alcomw $p |- ( A. x A. y ph <-> A. y A. x ph ) $=
 ( wal alcomimw impbii ) AEJDJADJEJACDEFIKABEDGHKL $.
 $}
 ${
 $d ph z $. $d ph w $. $d ps x $. $d ch y $. $d x y $. $d y z $.
 $d w x $.
 excomw.1 $e |- ( x = w -> ( ph <-> ps ) ) $.
 excomw.2 $e |- ( y = z -> ( ph <-> ch ) ) $.
 excomw $p |- ( E. x E. y ph <-> E. y E. x ph ) $=
 ( wex excomimw impbii ) AEJDJADJEJABDEGHKACEDFIKL $.
 $}
 ${
 $d x y $.
 hbn1fw.1 $e |- ( A. x ph -> A. y A. x ph ) $.
 hbn1fw.2 $e |- ( -. ps -> A. x -. ps ) $.
 hbn1fw.3 $e |- ( A. y ps -> A. x A. y ps ) $.
 hbn1fw.4 $e |- ( -. ph -> A. y -. ph ) $.
 hbn1fw.5 $e |- ( -. A. y ps -> A. x -. A. y ps ) $.
 hbn1fw.6 $e |- ( x = y -> ( ph <-> ps ) ) $.
 hbn1fw $p |- ( -. A. x ph -> A. x -. A. x ph ) $=
 ( wal wn cbvalw notbii hbxfrbi ) ACKZLBDKZLCPQABCDEFGHJMNIO $.
 $}
 ${
 $d y ph $. $d x ps $. $d x y $.
 hbn1w.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 hbn1w $p |- ( -. A. x ph -> A. x -. A. x ph ) $=
 ( wal ax-5 wn hbn1fw ) ABCDACFDGBHCGBDFZCGAHDGJHCGEI $.
 hba1w $p |- ( A. x ph -> A. x A. x ph ) $=
 ( wal wn wb weq cbvalvw notbii a1i spw con2i hbn1w con1i alimi 3syl ) ACF
 ZSGZCFZGZUBCFSCFUASTBDFZGZCDTUDHCDISUCABCDEJKLZMNTUDCDUEOUBSCSUAABCDEOPQR
 $.
 hbe1w $p |- ( E. x ph -> A. x E. x ph ) $=
 ( wex wn wal df-ex weq notbid hbn1w hbxfrbi ) ACFAGZCHGCACINBGCDCDJABEKLM
 $.
 $}
 ${
 $d x z $. $d x y $. $d z ph $. $d x ps $.
 hbalw.1 $e |- ( x = z -> ( ph <-> ps ) ) $.
 hbalw.2 $e |- ( ph -> A. x ph ) $.
 hbalw $p |- ( A. y ph -> A. x A. y ph ) $=
 ( wal alimi alcomimw syl ) ADHZACHZDHLCHAMDGIABDCEFJK $.
 $}
 ${
 $d x y $. $d ph y $. $d ps x $.
 nfa1w.x $e |- ( x = y -> ( ph <-> ps ) ) $.
 nfa1w $p |- F/ x A. x ph $=
 ( wal cbvalvw nfv nfxfr ) ACFBDFZCABCDEGJCHI $.
 $}
 ${
 $d x y $. $d ps x $. $d ph y $.
 19.8aw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 19.8aw $p |- ( ph -> E. x ph ) $=
 ( wex wn wal alnex weq notbid spw sylbir con4i ) ACFZAOGAGZCHPACIPBGCDCDJ
 ABEKLMN $.
 $}
 ${
 $d x y $. $d ps x $. $d ph y $.
 exexw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 exexw $p |- ( E. x ph <-> E. x E. x ph ) $=
 ( wal wex weq notbid hba1w spw alimi impbii notbii df-ex 2exnaln 3bitr4i
 wn ) ARZCFZRTCFZRACGZUBCGTUATUASBRZCDCDHABEIZJTSCSUCCDUDKLMNACOACCPQ $.
 $}
 ${
 $d x y z $.
 spaev $p |- ( A. x x = y -> x = y ) $=
 ( vz weq equequ1 spw ) ABDCBDACACBEF $.
 $}
 ${
 $d x y t $. $d y z t $.
 cbvaev $p |- ( A. x x = y -> A. z z = y ) $=
 ( vt weq wal ax7 cbvalivw syl ) ABEZAFDBEZDFCBEZCFJKADADBGHKLDCDCBGHI $.
 $}
 ${
 $d x y z $.
 aevlem0 $p |- ( A. x x = y -> A. z z = x ) $=
 ( weq wal spaev alrimiv cbvaev equeuclr al2imi sylc ) ABDZAEZLCECBDZCECAD
 ZCEMLCABFGABCHLNOCACBIJK $.
 $}
 ${
 $d x y u $. $d z t u $.
 aevlem $p |- ( A. x x = y -> A. z z = t ) $=
 ( vu weq wal cbvaev aevlem0 4syl ) ABFAGEBFEGAEFAGDEFDGCDFCGABEHEBAIAEDHD
 ECIJ $.
 $}
 ${
 $d x y $. $d u z $. $d u t $.
 aeveq $p |- ( A. x x = y -> z = t ) $=
 ( vu weq wal wex aevlem ax6ev ax7 aleximi mpi ax5e 3syl ) ABFAGECFZEGZCDF
 ZEHZRABECIQEDFZEHSEDJPTREECDKLMRENO $.
 $}
 ${
 $d x y $. $d v w z $.
 aev $p |- ( A. x x = y -> A. z t = u ) $=
 ( vv vw weq wal aevlem aeveq alrimiv syl ) ABHAIFGHFIZEDHZCIABFGJNOCFGEDK
 LM $.
 $}
 ${
 $v s $. $d w s z $.
 v.vs $f setvar s $.
 $d x y $. $d w s $.
 aev2 $p |- ( A. x x = y -> A. z A. t u = v ) $=
 ( vw v.vs weq wal aev alrimiv syl ) ABIAJGHIGJZEDIFJZCJABGHGKNOCGHFDEKLM
 $.
 $}
 ${
 $d x y $.
 hbaev $p |- ( A. x x = y -> A. z A. x x = y ) $=
 ( aev2 ) ABCBAAD $.
 $}
 ${
 $d u v $.
 naev $p |- ( -. A. x x = y -> -. A. u u = v ) $=
 ( weq wal aev con3i ) DCEDFABEAFDCABAGH $.
 $}
 ${
 $d t u $. $d v w z $.
 naev2 $p |- ( -. A. x x = y -> A. z -. A. t t = u ) $=
 ( vv vw weq wal wn naev ax-5 alimi 3syl ) ABHAIJFGHFIJZOCIEDHEIJZCIABGFKO
 CLOPCFGDEKMN $.
 $}
 ${
 $d x y $.
 hbnaev $p |- ( -. A. x x = y -> A. z -. A. x x = y ) $=
 ( naev2 ) ABCBAD $.
 $}
 ${
 $d x y z $. $d t y z $. $d ph y z $.
 sbjust $p |- ( A. y ( y = t -> A. x ( x = y -> ph ) ) <->
 A. z ( z = t -> A. x ( x = z -> ph ) ) ) $=
 ( weq wi wal equequ1 equequ2 imbi1d albidv imbi12d cbvalvw ) CEFZBCFZAGZB
 HZGDEFZBDFZAGZBHZGCDCDFZOSRUBCDEIUCQUABUCPTACDBJKLMN $.
 $}
 $c [ $. 
 $c / $. 
 $c ] $. 
 wsb $a wff [ y / x ] ph $.
 ${
 $d x y z $. $d t y z $. $d ph y z $.
 sbjust.1 $e |- ( A. y ( y = t -> A. x ( x = y -> ph ) ) <->
 A. z ( z = t -> A. x ( x = z -> ph ) ) ) $.
 df-sb $a |- ( [ t / x ] ph <-> A. y ( y = t -> A. x ( x = y -> ph ) ) ) $.
 $}
 ${
 $d y z x $. $d y z t $. $d y z ph $.
 dfsb $p |- ( [ t / x ] ph <-> A. y ( y = t -> A. x ( x = y -> ph ) ) ) $=
 ( vz sbjust df-sb ) ABCEDABCEDFG $.
 $}
 ${
 sbtlem.1 $e |- ph $.
 sbtlem $p |- A. y ( y = t -> A. x ( x = y -> ph ) ) $=
 ( weq wi wal a1i ax-gen ) CDFZBCFZAGZBHZGCNKMBALEIJIJ $.
 $}
 ${
 $d x y z $. $d t y z $. $d ph y z $.
 sbt.1 $e |- ph $.
 sbt $p |- [ t / x ] ph $=
 ( vy vz wsb weq wi wal sbtlem 2th df-sb mpbir ) ABCGECHBEHAIBJIEJZABECDKZ
 ABEFCOFCHBFHAIBJIFJPABFCDKLMN $.
 $}
 sbtru $p |- [ y / x ] T. $=
 ( wtru tru sbt ) CABDE $.
 ${
 $d y x $. $d y t $. $d y ph $.
 stdpc4 $p |- ( A. x ph -> [ t / x ] ph ) $=
 ( vy wal weq wi wsb ala1 a1d alrimiv dfsb sylibr ) ABEZDCFZBDFZAGBEZGZDEA
 BCHNRDNQOAPBIJKABDCLM $.
 $}
 ${
 sbtALT.1 $e |- ph $.
 $( (New usage is discouraged.) $) 
 sbtALT $p |- [ y / x ] ph $=
 ( wsb stdpc4 mpg ) AABCEBABCFDG $.
 $}
 2stdpc4 $p |- ( A. x A. y ph -> [ z / x ] [ w / y ] ph ) $=
 ( wal wsb stdpc4 alimi syl ) ACFZBFACEGZBFLBDGKLBACEHILBDHJ $.
 ${
 $d y z $. $d x z $. $d ph z $. $d ps z $.
 sbi1 $p |- ( [ y / x ] ( ph -> ps ) ->
 ( [ y / x ] ph -> [ y / x ] ps ) ) $=
 ( vz wi wsb weq wal dfsb ax-2 al2imi imim3i 3imtr4g sylbi ) ABFZCDGEDHZCE
 HZPFZCIZFZEIZACDGZBCDGZFPCEDJUBQRAFZCIZFZEIQRBFZCIZFZEIUCUDUAUGUJETUFUIQS
 UEUHCRABKLMLACEDJBCEDJNO $.
 $}
 spsbim $p |- ( A. x ( ph -> ps ) -> ( [ t / x ] ph -> [ t / x ] ps ) ) $=
 ( wi wal wsb stdpc4 sbi1 syl ) ABEZCFKCDGACDGBCDGEKCDHABCDIJ $.
 spsbbi $p |- ( A. x ( ph <-> ps ) -> ( [ t / x ] ph <-> [ t / x ] ps ) ) $=
 ( wb wal wsb wi biimp alimi spsbim syl biimpr impbid ) ABEZCFZACDGZBCDGZPAB
 HZCFQRHOSCABIJABCDKLPBAHZCFRQHOTCABMJBACDKLN $.
 ${
 sbimi.1 $e |- ( ph -> ps ) $.
 sbimi $p |- ( [ t / x ] ph -> [ t / x ] ps ) $=
 ( wi wsb sbt sbi1 ax-mp ) ABFZCDGACDGBCDGFKCDEHABCDIJ $.
 $}
 ${
 sb2imi.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sb2imi $p |- ( [ t / x ] ph -> ( [ t / x ] ps -> [ t / x ] ch ) ) $=
 ( wsb wi sbimi sbi1 syl ) ADEGBCHZDEGBDEGCDEGHALDEFIBCDEJK $.
 $}
 ${
 sbbii.1 $e |- ( ph <-> ps ) $.
 sbbii $p |- ( [ t / x ] ph <-> [ t / x ] ps ) $=
 ( wb wsb spsbbi mpg ) ABFACDGBCDGFCABCDHEI $.
 $( (New usage is discouraged.) $) 
 sbbiiOLD $p |- ( [ t / x ] ph <-> [ t / x ] ps ) $=
 ( wsb biimpi sbimi biimpri impbii ) ACDFBCDFABCDABEGHBACDABEIHJ $.
 2sbbii $p |- ( [ t / x ] [ u / y ] ph <-> [ t / x ] [ u / y ] ps ) $=
 ( wsb sbbii ) ADEHBDEHCFABDEGII $.
 $}
 ${
 $d x ph $.
 sbimdv.1 $e |- ( ph -> ( ps -> ch ) ) $.
 sbimdv $p |- ( ph -> ( [ t / x ] ps -> [ t / x ] ch ) ) $=
 ( wi wal wsb alrimiv spsbim syl ) ABCGZDHBDEICDEIGAMDFJBCDEKL $.
 $}
 ${
 $d x ph $.
 sbbidv.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 sbbidv $p |- ( ph -> ( [ t / x ] ps <-> [ t / x ] ch ) ) $=
 ( wb wal wsb alrimiv spsbbi syl ) ABCGZDHBDEICDEIGAMDFJBCDEKL $.
 $}
 sban $p |- ( [ y / x ] ( ph /\ ps ) <-> ( [ y / x ] ph /\ [ y / x ] ps ) ) $=
 ( wa wsb simpl sbimi simpr jca pm3.2 sb2imi imp impbii ) ABEZCDFZACDFZBCDFZ
 EPQROACDABGHOBCDABIHJQRPABOCDABKLMN $.
 sb3an $p |- ( [ y / x ] ( ph /\ ps /\ ch ) <->
 ( [ y / x ] ph /\ [ y / x ] ps /\ [ y / x ] ch ) ) $=
 ( wa wsb w3a sban anbi1i df-3an sbbii bitri 3bitr4i ) ABFZDEGZCDEGZFZADEGZB
 DEGZFZQFABCHZDEGZSTQHPUAQABDEIJUCOCFZDEGRUBUDDEABCKLOCDEIMSTQKN $.
 ${
 $d y x $. $d y t $. $d y ph $.
 spsbe $p |- ( [ t / x ] ph -> E. x ph ) $=
 ( vy wsb weq wi wal wex dfsb alequexv sylbi exsbim syl ) ABCEZBDFAGBHZDIZ
 ABIODCFPGDHQABDCJPDCKLABDMN $.
 $}
 ${
 $d u x $. $d u y $. $d u z $. $d u ph $.
 sbequ $p |- ( x = y -> ( [ x / z ] ph <-> [ y / z ] ph ) ) $=
 ( vu weq wi wal wsb equequ2 imbi1d albidv dfsb 3bitr4g ) BCFZEBFZDEFAGDHZ
 GZEHECFZQGZEHADBIADCIORTEOPSQBCEJKLADEBMADECMN $.
 $}
 $( (New usage is discouraged.) $) 
 sbequiOLD $p |- ( x = y -> ( [ x / z ] ph -> [ y / z ] ph ) ) $=
 ( weq wsb sbequ biimpd ) BCEADBFADCFABCDGH $.
 ${
 $d y x t $. $d y ph $.
 sb6 $p |- ( [ t / x ] ph <-> A. x ( x = t -> ph ) ) $=
 ( vy wsb weq wi wal dfsb equequ2 imbi1d albidv equsalvw bitri ) ABCEDCFZB
 DFZAGZBHZGDHBCFZAGZBHZABDCIRUADCOQTBOPSADCBJKLMN $.
 $}
 ${
 $d x y z $. $d w y $.
 2sb6 $p |- ( [ z / x ] [ w / y ] ph <->
 A. x A. y ( ( x = z /\ y = w ) -> ph ) ) $=
 ( wsb weq wi wal wa sb6 19.21v impexp albii imbi2i 3bitr4ri bitri ) ACEFZ
 BDFBDGZRHZBISCEGZJAHZCIZBIRBDKTUCBSUAAHZHZCISUDCIZHUCTSUDCLUBUECSUAAMNRUF
 SACEKOPNQ $.
 $}
 ${
 $d x y $.
 sb1v $p |- ( [ y / x ] ph -> E. x ( x = y /\ ph ) ) $=
 ( wsb weq wi wal wa wex sb6 equs4v sylbi ) ABCDBCEZAFBGMAHBIABCJABCKL $.
 $}
 ${
 $d x ph $.
 sbv $p |- ( [ t / x ] ph <-> ph ) $=
 ( wsb wex spsbe ax5e syl wal ax-5 stdpc4 impbii ) ABCDZAMABEAABCFABGHAABI
 MABJABCKHL $.
 $}
 ${
 $d ph x $. $d ph z $.
 sbcom4 $p |- ( [ w / x ] [ y / z ] ph <-> [ y / x ] [ w / z ] ph ) $=
 ( wsb sbv sbbii bitri 3bitr4i ) ABEFAADCFZBEFADEFZBCFZABEGKABEADCGHMABCFA
 LABCADEGHABCGIJ $.
 $}
 ${
 pm11.07.1 $e |- ph $.
 $( (New usage is discouraged.) $) 
 pm11.07 $p |- ph $=
 ( ) B $.
 $}
 ${
 $d x ph $.
 sbrimvw $p |- ( [ y / x ] ( ph -> ps ) <-> ( ph -> [ y / x ] ps ) ) $=
 ( wi wsb sbv sbi1 biimtrrid wn pm2.21 sbimi sylbir ax-1 ja impbii ) ABEZC
 DFZABCDFZEAACDFRSACDGABCDHIASRAJZTCDFRTCDGTQCDABKLMBQCDBANLOP $.
 $}
 ${
 $d x y $. $d x ph $.
 $( (New usage is discouraged.) $) 
 sbrimvwOLD $p |- ( [ y / x ] ( ph -> ps ) <-> ( ph -> [ y / x ] ps ) ) $=
 ( wi wsb weq wal sb6 bi2.04 albii 19.21v 3bitr2i imbi2i bitr4i ) ABEZCDFZ
 ACDGZBEZCHZEZABCDFZEQRPEZCHASEZCHUAPCDIUDUCCARBJKASCLMUBTABCDINO $.
 $}
 ${
 $d t x $.
 sbbiiev.1 $e |- ( x = t -> ( ph <-> ps ) ) $.
 sbbiiev $p |- ( [ t / x ] ph <-> [ t / x ] ps ) $=
 ( weq wi wal wsb pm5.74i albii sb6 3bitr4i ) CDFZAGZCHNBGZCHACDIBCDIOPCNA
 BEJKACDLBCDLM $.
 $}
 ${
 $d x y $. $d x ps $.
 sbievw.is $e |- ( x = y -> ( ph <-> ps ) ) $.
 sbievw $p |- ( [ y / x ] ph <-> ps ) $=
 ( wsb sbbiiev sbv bitri ) ACDFBCDFBABCDEGBCDHI $.
 $}
 ${
 $d x ph $. $d x ch $. $d x y $.
 sbiedvw.1 $e |- ( ( ph /\ x = y ) -> ( ps <-> ch ) ) $.
 sbiedvw $p |- ( ph -> ( [ y / x ] ps <-> ch ) ) $=
 ( wsb wi sbrimvw weq wb expcom pm5.74d sbievw bitr3i pm5.74ri ) ABDEGZCAQ
 HABHZDEGACHZABDEIRSDEDEJZABCATBCKFLMNOP $.
 $}
 ${
 $d x y ps $. $d x y t $. $d u y $.
 2sbievw.1 $e |- ( ( x = t /\ y = u ) -> ( ph <-> ps ) ) $.
 2sbievw $p |- ( [ t / x ] [ u / y ] ph <-> ps ) $=
 ( wsb weq sbiedvw sbievw ) ADEHBCFCFIABDEGJK $.
 $}
 ${
 $d y z $.
 sbcom3vv $p |- ( [ z / y ] [ y / x ] ph <-> [ z / y ] [ z / x ] ph ) $=
 ( wsb sbequ sbbiiev ) ABCEABDECDACDBFG $.
 $}
 ${
 $d x w $. $d w y $. $d w ph $. $d w ps $. $d x ch $.
 sbievw2.1 $e |- ( x = w -> ( ph <-> ch ) ) $.
 sbievw2.2 $e |- ( w = y -> ( ch <-> ps ) ) $.
 sbievw2 $p |- ( [ y / x ] ph <-> ps ) $=
 ( wsb sbcom3vv sbievw sbbii sbv 3bitr3i bitr3i ) ADEIZCFEIZBADFIZFEIPFEIQ
 PADFEJRCFEACDFGKLPFEMNCBFEHKO $.
 $}
 ${
 $d x z w $. $d z ph w $. $d y w $.
 sbco2vv $p |- ( [ y / z ] [ z / x ] ph <-> [ y / x ] ph ) $=
 ( vw wsb sbequ sbievw2 ) ABDFABCFABEFDCEADEBGAECBGH $.
 $}
 ${
 $d x y $. $d ph y $. $d ps x $.
 cbvsbv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbvsbv $p |- ( [ z / x ] ph <-> [ z / y ] ps ) $=
 ( wsb sbco2vv sbievw sbbii bitr3i ) ACEGACDGZDEGBDEGACEDHLBDEABCDFIJK $.
 $}
 ${
 $d v w ph $. $d v w x $. $d v w y $.
 sbco4lem $p |- ( [ x / v ] [ y / x ] [ v / y ] ph <->
 [ x / w ] [ y / x ] [ w / y ] ph ) $=
 ( wsb weq sbequ sbbidv cbvsbv ) ACEFZBCFACDFZBCFEDBEDGKLBCAEDCHIJ $.
 $}
 ${
 $d t u v ph $. $d t u v x $. $d t u v y $. $d w ph $. $d w x $.
 $d w y $. $d t w $.
 sbco4 $p |- ( [ y / u ] [ x / v ] [ u / x ] [ v / y ] ph <->
 [ x / w ] [ y / x ] [ w / y ] ph ) $=
 ( vt wsb weq sbequ sbbidv sbievw sbco4lem 3bitri ) ACEHZBFHZEBHZFCHOBCHZE
 BHZACGHBCHGBHACDHBCHDBHQSFCFCIPREBOFCBJKLABCGEMABCDGMN $.
 $}
 ${
 $d x w z $. $d y w $.
 equsb3 $p |- ( [ y / x ] x = z <-> y = z ) $=
 ( vw weq equequ1 sbievw2 ) ACEBCEDCEABDADCFDBCFG $.
 equsb3r $p |- ( [ y / x ] z = x <-> z = y ) $=
 ( vw weq equequ2 sbievw2 ) CAECBECDEABDADCFDBCFG $.
 $}
 ${
 $d x y $.
 equsb1v $p |- [ y / x ] x = y $=
 ( weq wsb equid equsb3 mpbir ) ABCABDBBCBEABBFG $.
 $}
 nsb $p |- ( A. x -. ph -> -. [ t / x ] ph ) $=
 ( wn wal wex wsb alnex biimpi spsbe nsyl ) ADBEZABFZABCGLMDABHIABCJK $.
 sbn1 $p |- ( [ t / x ] -. ph -> -. [ t / x ] ph ) $=
 ( wn wsb wfal nsb fal mpg pm2.21 sb2imi mtoi ) ADZBCEABCEFBCEZFDNDBFBCGHIMA
 FBCAFJKL $.
 $c e. $. 
 ${
 $v A $.
 $v B $.
 wcel.cA $f class A $.
 wcel.cB $f class B $.
 wcel $a wff A e. B $.
 $}
 wel $p wff x e. y $=
 ( cv wcel ) ACBCD $.
 $( (New usage is discouraged.) $) 
 ax-8 $a |- ( x = y -> ( x e. z -> y e. z ) ) $.
 ${
 $d x y $.
 $( (New usage is discouraged.) $) 
 ax8v $p |- ( x = y -> ( x e. z -> y e. z ) ) $=
 ( ax-8 ) ABCD $.
 $}
 ${
 $d x y $. $d x z $.
 ax8v1 $p |- ( x = y -> ( x e. z -> y e. z ) ) $=
 ( ax8v ) ABCD $.
 $}
 ${
 $d x y $. $d y z $.
 ax8v2 $p |- ( x = y -> ( x e. z -> y e. z ) ) $=
 ( ax8v ) ABCD $.
 $}
 ${
 $d t x $. $d t y $. $d t z $.
 ax8 $p |- ( x = y -> ( x e. z -> y e. z ) ) $=
 ( vt weq wa wex wel wi equvinv ax8v2 equcoms ax8v1 sylan9 exlimiv sylbi )
 ABEDAEZDBEZFZDGACHZBCHZIZABDJSUBDQTDCHZRUATUCIADADCKLDBCMNOP $.
 $}
 elequ1 $p |- ( x = y -> ( x e. z <-> y e. z ) ) $=
 ( weq wel ax8 wi equcoms impbid ) ABDACEZBCEZABCFKJGBABACFHI $.
 ${
 $d w x z $. $d w y $.
 elsb1 $p |- ( [ y / x ] x e. z <-> y e. z ) $=
 ( vw wel elequ1 sbievw2 ) ACEBCEDCEABDADCFDBCFG $.
 $}
 ${
 $d x z $. $d y z $.
 cleljust $p |- ( x e. y <-> E. z ( z = x /\ z e. y ) ) $=
 ( weq wel wa wex elequ1 equsexvw bicomi ) CADCBEZFCGABEZKLCACABHIJ $.
 $}
 $( (New usage is discouraged.) $) 
 ax-9 $a |- ( x = y -> ( z e. x -> z e. y ) ) $.
 ${
 $d x y $.
 $( (New usage is discouraged.) $) 
 ax9v $p |- ( x = y -> ( z e. x -> z e. y ) ) $=
 ( ax-9 ) ABCD $.
 $}
 ${
 $d x y $. $d x z $.
 ax9v1 $p |- ( x = y -> ( z e. x -> z e. y ) ) $=
 ( ax9v ) ABCD $.
 $}
 ${
 $d x y $. $d y z $.
 ax9v2 $p |- ( x = y -> ( z e. x -> z e. y ) ) $=
 ( ax9v ) ABCD $.
 $}
 ${
 $d t x $. $d t y $. $d t z $.
 ax9 $p |- ( x = y -> ( z e. x -> z e. y ) ) $=
 ( vt weq wa wex wel wi equvinv ax9v2 equcoms ax9v1 sylan9 exlimiv sylbi )
 ABEDAEZDBEZFZDGCAHZCBHZIZABDJSUBDQTCDHZRUATUCIADADCKLDBCMNOP $.
 $}
 elequ2 $p |- ( x = y -> ( z e. x <-> z e. y ) ) $=
 ( weq wel ax9 wi equcoms impbid ) ABDCAEZCBEZABCFKJGBABACFHI $.
 ${
 $d x z $. $d y z $.
 elequ2g $p |- ( x = y -> A. z ( z e. x <-> z e. y ) ) $=
 ( weq wel wb elequ2 alrimiv ) ABDCAECBEFCABCGH $.
 $}
 ${
 $d w x z $. $d w y $.
 elsb2 $p |- ( [ y / x ] z e. x <-> z e. y ) $=
 ( vw wel elequ2 sbievw2 ) CAECBECDEABDADCFDBCFG $.
 $}
 elequ12 $p |- ( ( x = y /\ z = t ) -> ( x e. z <-> y e. t ) ) $=
 ( weq wel elequ1 elequ2 sylan9bb ) ABEACFBCFCDEBDFABCGCDBHI $.
 ${
 $d x y $.
 ru0 $p |- -. A. x ( x e. y <-> -. x e. x ) $=
 ( wel wn wb wal pm5.19 weq elequ1 elequ12 anidms notbid bibi12d spvv mto
 ) ABCZAACZDZEZAFBBCZTDZEZTGSUBABABHZPTRUAABBIUCQTUCQTEABABJKLMNO $.
 $}
 ax6dgen $p |- -. A. x -. x = x $=
 ( weq wn wal equid notnoti spfalw mt2 ) AABZCZADIAEZJAIKFGH $.
 ${
 $d y ph $. $d x ps $. $d x y $.
 ax10w.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 ax10w $p |- ( -. A. x ph -> A. x -. A. x ph ) $=
 ( hbn1w ) ABCDEF $.
 $}
 ${
 $d y z $. $d x y $. $d z ph $. $d y ps $.
 ax11w.1 $e |- ( y = z -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 ax11w $p |- ( A. x A. y ph -> A. y A. x ph ) $=
 ( alcomimw ) ABCDEFG $.
 $}
 ax11dgen $p |- ( A. x A. x ph -> A. x A. x ph ) $=
 ( wal id ) ABCBCD $.
 ${
 $d x ps $.
 ax12wlemw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 ax12wlem $p |- ( x = y -> ( ph -> A. x ( x = y -> ph ) ) ) $=
 ( ax-5 ax12i ) ABCDEBCFG $.
 $}
 ${
 $d y z $. $d x ps $. $d z ph $. $d y ch $.
 ax12w.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 ax12w.2 $e |- ( y = z -> ( ph <-> ch ) ) $.
 ax12w $p |- ( x = y -> ( A. y ph -> A. x ( x = y -> ph ) ) ) $=
 ( wal weq wi spw ax12wlem syl5 ) AEIADEJZOAKDIACEFHLABDEGMN $.
 $}
 ax12dgen $p |- ( x = x -> ( A. x ph -> A. x ( x = x -> ph ) ) ) $=
 ( wal weq wi ala1 a1i ) ABCBBDZAEBCEHAHBFG $.
 ${
 $d x y z w v $.
 ax12wdemo $p |- ( x = y
 -> ( A. y ( x e. y /\ A. x z e. x /\ A. y A. z y e. x )
 -> A. x ( x = y -> ( x e. y /\ A. x z e. x /\ A. y A. z y e. x ) ) ) ) $=
 ( vw vv wel wal w3a weq elequ1 elequ2 cbvalvw a1i albidv bitrid 3anbi123d
 wb 3anbi13d ax12w ) ABFZCAFZAGZBAFZCGZBGZHBBFZCDFZDGZEBFZCGZEGZHAEFZUBEAF
 ZCGZEGZHABEABIZTUFUBUHUEUKABBJUBUHQUPUAUGADADCKLMUEUOUPUKUDUNBEBEIZUCUMCB
 EAJNLZUPUNUJEUPUMUICABEKNNOPUQTULUEUOUBBEAKUEUOQUQURMRS $.
 $}
 ${
 $d x y $. $d x z $.
 ax13w $p |- ( -. x = y -> ( y = z -> A. x y = z ) ) $=
 ( weq wn ax5d ) ABDEBCDAF $.
 $}
 ax13dgen1 $p |- ( -. x = x -> ( x = z -> A. x x = z ) ) $=
 ( weq wal wi equid pm2.24i ) AACABCZHADEAFG $.
 ax13dgen2 $p |- ( -. x = y -> ( y = x -> A. x y = x ) ) $=
 ( weq wn wal equcomi pm2.21 syl5 ) BACZABCZJDIAEZBAFJKGH $.
 ax13dgen3 $p |- ( -. x = y -> ( y = y -> A. x y = y ) ) $=
 ( weq wal wn equid ax-gen 2a1i ) BBCZADABCEIIABFGH $.
 ax13dgen4 $p |- ( -. x = x -> ( x = x -> A. x x = x ) ) $=
 ( weq wal pm2.21 ) AABZEACD $.
 $( (New usage is discouraged.) $) 
 ax-10 $a |- ( -. A. x ph -> A. x -. A. x ph ) $.
 hbn1 $p |- ( -. A. x ph -> A. x -. A. x ph ) $=
 ( ax-10 ) ABC $.
 hbe1 $p |- ( E. x ph -> A. x E. x ph ) $=
 ( wex wn wal df-ex hbn1 hbxfrbi ) ABCADZBEDBABFIBGH $.
 hbe1a $p |- ( E. x A. x ph -> A. x ph ) $=
 ( wal wex wn df-ex hbn1 con1i sylbi ) ABCZBDJEBCZEJJBFJKABGHI $.
 ${
 nf5di.1 $e |- ( ph -> F/ x ph ) $.
 nf5di $p |- F/ x ph $=
 ( wex wal hbe1 nfrd com12 eximdh pm2.43i hbe1a syl nfi ) ABABDZABEZBDZONP
 NAOBABFANOAABCGHIJABKLM $.
 $}
 nf5-1 $p |- ( A. x ( ph -> A. x ph ) -> F/ x ph ) $=
 ( wal wi wex exim hbe1a syl6 nfd ) AABCZDBCZABKABEJBEJAJBFABGHI $.
 ${
 nf5i.1 $e |- ( ph -> A. x ph ) $.
 nf5i $p |- F/ x ph $=
 ( wal wi wnf nf5-1 mpg ) AABDEABFBABGCH $.
 $}
 ${
 nf5dh.1 $e |- ( ph -> A. x ph ) $.
 nf5dh.2 $e |- ( ph -> ( ps -> A. x ps ) ) $.
 nf5dh $p |- ( ph -> F/ x ps ) $=
 ( wal wi wnf alrimih nf5-1 syl ) ABBCFGZCFBCHALCDEIBCJK $.
 $}
 ${
 $d x ph $.
 nf5dv.1 $e |- ( ph -> ( ps -> A. x ps ) ) $.
 nf5dv $p |- ( ph -> F/ x ps ) $=
 ( ax-5 nf5dh ) ABCACEDF $.
 $}
 ${
 $d x y $.
 nfnaew $p |- F/ z -. A. x x = y $=
 ( weq wal wn hbnaev nf5i ) ABDAEFCABCGH $.
 $}
 nfe1 $p |- F/ x E. x ph $=
 ( wex hbe1 nf5i ) ABCBABDE $.
 nfa1 $p |- F/ x A. x ph $=
 ( wal wn wex alex nfe1 nfn nfxfr ) ABCADZBEZDBABFKBJBGHI $.
 nfna1 $p |- F/ x -. A. x ph $=
 ( wal nfa1 nfn ) ABCBABDE $.
 nfia1 $p |- F/ x ( A. x ph -> A. x ps ) $=
 ( wal nfa1 nfim ) ACDBCDCACEBCEF $.
 nfnf1 $p |- F/ x F/ x ph $=
 ( wnf wex wal wi df-nf nfe1 nfa1 nfim nfxfr ) ABCABDZABEZFBABGLMBABHABIJK
 $.
 modal5 $p |- ( -. A. x -. ph -> A. x -. A. x -. ph ) $=
 ( wn hbn1 ) ACBD $.
 ${
 $d x y $.
 nfs1v $p |- F/ x [ y / x ] ph $=
 ( wsb weq wi wal sb6 nfa1 nfxfr ) ABCDBCEAFZBGBABCHKBIJ $.
 $}
 ax-11 $a |- ( A. x A. y ph -> A. y A. x ph ) $.
 ${
 alcoms.1 $e |- ( A. x A. y ph -> ps ) $.
 alcoms $p |- ( A. y A. x ph -> ps ) $=
 ( wal ax-11 syl ) ACFDFADFCFBADCGEH $.
 $}
 alcom $p |- ( A. x A. y ph <-> A. y A. x ph ) $=
 ( wal ax-11 impbii ) ACDBDABDCDABCEACBEF $.
 alrot3 $p |- ( A. x A. y A. z ph <-> A. y A. z A. x ph ) $=
 ( wal alcom albii bitri ) ADEZCEBEIBEZCEABEDEZCEIBCFJKCABDFGH $.
 alrot4 $p |- ( A. x A. y A. z A. w ph <-> A. z A. w A. x A. y ph ) $=
 ( wal alrot3 albii bitri ) AEFDFCFZBFACFZEFDFZBFKBFEFDFJLBACDEGHKBDEGI $.
 excom $p |- ( E. x E. y ph <-> E. y E. x ph ) $=
 ( wn wal wex alcom notbii 2exnaln 3bitr4i ) ADZCEBEZDKBECEZDACFBFABFCFLMKBC
 GHABCIACBIJ $.
 excomim $p |- ( E. x E. y ph -> E. y E. x ph ) $=
 ( wex excom biimpi ) ACDBDABDCDABCEF $.
 excom13 $p |- ( E. x E. y E. z ph <-> E. z E. y E. x ph ) $=
 ( wex excom exbii 3bitri ) ADEZCEBEIBEZCEABEZDEZCEKCEDEIBCFJLCABDFGKCDFH $.
 exrot3 $p |- ( E. x E. y E. z ph <-> E. y E. z E. x ph ) $=
 ( wex excom13 excom bitri ) ADECEBEABEZCEDEIDECEABCDFIDCGH $.
 exrot4 $p |- ( E. x E. y E. z E. w ph <-> E. z E. w E. x E. y ph ) $=
 ( wex excom13 exbii bitri ) AEFDFCFZBFACFZDFEFZBFKBFEFDFJLBACDEGHKBEDGI $.
 ${
 hbal.1 $e |- ( ph -> A. x ph ) $.
 hbal $p |- ( A. y ph -> A. x A. y ph ) $=
 ( wal alimi ax-11 syl ) ACEZABEZCEIBEAJCDFACBGH $.
 $}
 ${
 hbald.1 $e |- ( ph -> A. y ph ) $.
 hbald.2 $e |- ( ph -> ( ps -> A. x ps ) ) $.
 hbald $p |- ( ph -> ( A. y ps -> A. x A. y ps ) ) $=
 ( wal alimdh ax-11 syl6 ) ABDGZBCGZDGKCGABLDEFHBDCIJ $.
 $}
 ${
 $d w x y $. $d w x z $. $d w ph $.
 sbal $p |- ( [ z / y ] A. x ph <-> A. x [ z / y ] ph ) $=
 ( vw weq wi wal wsb alcom 19.21v albii bitr3i imbi2i dfsb 3bitr4i ) EDFZC
 EFZAGZCHZGZBHZEHZUAEHZBHABHZCDIZACDIZBHUAEBJQRUEGZCHZGZEHQTBHZGZEHUFUCUJU
 LEUIUKQUISBHZCHUKUMUHCRABKLSCBJMNLUECEDOUBULEQTBKLPUGUDBACEDOLP $.
 $}
 ${
 $d x z $. $d y z $.
 sbalv.1 $e |- ( [ y / x ] ph <-> ps ) $.
 sbalv $p |- ( [ y / x ] A. z ph <-> A. z ps ) $=
 ( wal wsb sbal albii bitri ) AEGCDHACDHZEGBEGAECDILBEFJK $.
 $}
 ${
 $d x z w $. $d y z w $. $d ph w $.
 hbsbw.1 $e |- ( ph -> A. z ph ) $.
 hbsbw $p |- ( [ y / x ] ph -> A. z [ y / x ] ph ) $=
 ( wsb wal sbimi sbal sylib ) ABCFZADGZBCFKDGALBCEHADBCIJ $.
 $}
 ${
 $d x z $. $d u v x w $. $d u v y z $. $d u v ph $.
 sbcom2 $p |- ( [ w / z ] [ y / x ] ph <-> [ y / x ] [ w / z ] ph ) $=
 ( vv vu weq wsb wb wi wal 2sb6 alcom ancomst sbequ sbbidv ax6ev exlimiiv
 wa 2albii 3bitri bitr4i bitr3id sylan9bb sylan9bbr bitr3d ex ) FEHZABCIZD
 EIZADEIZBCIZJZFGCHZUIUNKGUOUIUNUOUITADFIZBGIZUKUMUOUQUJDFIZUIUKUQABGIZDFI
 ZUOURUTBGHZDFHZTAKZDLBLZUQUTVBVATAKZBLDLVEDLBLVDADBFGMVEDBNVEVCBDVBVAAOUA
 UBABDGFMUCUOUSUJDFAGCBPQUDUJFEDPUEUIUQULBGIUOUMUIUPULBGAFEDPQULGCBPUFUGUH
 GCRSFERS $.
 $}
 nfa2 $p |- F/ x A. y A. x ph $=
 ( wal alcom nfa1 nfxfr ) ABDCDACDZBDBACBEHBFG $.
 ${
 nfexhe.1 $e |- ( E. x ph -> ph ) $.
 nfexhe $p |- F/ x E. y ph $=
 ( wex hbe1 excomim eximi syl alrimih nfi ) ACEZBLBEZLBLBFMABEZCELABCGNACD
 HIJK $.
 $}
 nfexa2 $p |- F/ x E. y A. x ph $=
 ( wal hbe1a nfexhe ) ABDBCABEF $.
 $( (New usage is discouraged.) $) 
 ax-12 $a |- ( x = y -> ( A. y ph -> A. x ( x = y -> ph ) ) ) $.
 ${
 $d x y $. $d y ph $.
 ax12v $p |- ( x = y -> ( ph -> A. x ( x = y -> ph ) ) ) $=
 ( wal weq wi ax-5 ax-12 syl5 ) AACDBCEZJAFBDACGABCHI $.
 $}
 ${
 $d x y z $. $d z ph $.
 ax12v2 $p |- ( x = y -> ( ph -> A. x ( x = y -> ph ) ) ) $=
 ( vz weq wi wal equtrr ax12v imim1d alimdv syl9r syld ax6evr exlimiiv ) C
 DEZBCEZAQAFZBGZFZFDPQBDEZTCDBHZUAAUAAFZBGPSABDIPUCRBPQUAAUBJKLMDCNO $.
 $}
 ${
 $d x y $.
 ax12ev2 $p |- ( E. x ( x = y /\ ph ) -> ( x = y -> ph ) ) $=
 ( weq wa wex wn wi wal exnalimn ax12v2 con1d biimtrid com12 ) BCDZOAEBFZA
 POAGZHBIZGOAOABJOARQBCKLMN $.
 $}
 ${
 $d x y $.
 ax12ev2c $p |- ( x = y -> ( E. y ( x = y /\ ph ) -> ph ) ) $=
 ( weq wa wex equcomi anim1i eximi ax12ev2 syl2imc ) BCDZAEZCFCBDZAEZCFLNA
 MOCLNABCGZHIPACBJK $.
 $}
 ${
 $d x y $. $d y ph $.
 19.8a $p |- ( ph -> E. x ph ) $=
 ( vy weq wex wi wal ax12v alequexv syl6 ax6evr exlimiiv ) BCDZAABEZFCMAMA
 FBGNABCHABCIJCBKL $.
 $}
 ${
 19.8ad.1 $e |- ( ph -> ps ) $.
 19.8ad $p |- ( ph -> E. x ps ) $=
 ( wex 19.8a syl ) ABBCEDBCFG $.
 $}
 sp $p |- ( A. x ph -> ph ) $=
 ( wal wn wex alex 19.8a con1i sylbi ) ABCADZBEZDAABFAKJBGHI $.
 ${
 spi.1 $e |- A. x ph $.
 spi $p |- ph $=
 ( wal sp ax-mp ) ABDACABEF $.
 $}
 ${
 sps.1 $e |- ( ph -> ps ) $.
 sps $p |- ( A. x ph -> ps ) $=
 ( wal sp syl ) ACEABACFDG $.
 $}
 2sp $p |- ( A. x A. y ph -> ph ) $=
 ( wal sp sps ) ACDABACEF $.
 ${
 spsd.1 $e |- ( ph -> ( ps -> ch ) ) $.
 spsd $p |- ( ph -> ( A. x ps -> ch ) ) $=
 ( wal sp syl5 ) BDFBACBDGEH $.
 $}
 19.2g $p |- ( A. x ph -> E. y ph ) $=
 ( wex 19.8a sps ) AACDBACEF $.
 ${
 19.21bi.1 $e |- ( ph -> A. x ps ) $.
 19.21bi $p |- ( ph -> ps ) $=
 ( wal sp syl ) ABCEBDBCFG $.
 $}
 ${
 19.21bbi.1 $e |- ( ph -> A. x A. y ps ) $.
 19.21bbi $p |- ( ph -> ps ) $=
 ( wal 19.21bi ) ABDABDFCEGG $.
 $}
 ${
 19.23bi.1 $e |- ( E. x ph -> ps ) $.
 19.23bi $p |- ( ph -> ps ) $=
 ( wex 19.8a syl ) AACEBACFDG $.
 $}
 ${
 nexr.1 $e |- -. E. x ph $.
 nexr $p |- -. ph $=
 ( wex 19.8a mto ) AABDCABEF $.
 $}
 qexmid $p |- E. x ( ph -> A. x ph ) $=
 ( wal 19.8a 19.35ri ) AABCZBFBDE $.
 nf5r $p |- ( F/ x ph -> ( ph -> A. x ph ) ) $=
 ( wex wnf wal 19.8a id nfrd syl5 ) AABCABDZABEABFJABJGHI $.
 ${
 nf5ri.1 $e |- F/ x ph $.
 nf5ri $p |- ( ph -> A. x ph ) $=
 ( wal nfri 19.23bi ) AABDBABCEF $.
 $}
 ${
 nf5rd.1 $e |- ( ph -> F/ x ps ) $.
 nf5rd $p |- ( ph -> ( ps -> A. x ps ) ) $=
 ( wnf wal wi nf5r syl ) ABCEBBCFGDBCHI $.
 $}
 ${
 $d x y $.
 spimedv.1 $e |- ( ch -> F/ x ph ) $.
 spimedv.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimedv $p |- ( ch -> ( ph -> E. x ps ) ) $=
 ( wal wex nf5rd weq wi ax6ev eximii 19.35i syl6 ) CAADHBDICADFJABDDEKABLD
 DEMGNOP $.
 $}
 ${
 $d x y $.
 spimefv.1 $e |- F/ x ph $.
 spimefv.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimefv $p |- ( ph -> E. x ps ) $=
 ( wex wi wtru wnf a1i spimedv mptru ) ABCGHABICDACJIEKFLM $.
 $}
 ${
 nfim1.1 $e |- F/ x ph $.
 nfim1.2 $e |- ( ph -> F/ x ps ) $.
 nfim1 $p |- F/ x ( ph -> ps ) $=
 ( wal wn wo wi wnf nf3 mpbi nftht sps nfimd pm2.21 alimi syl jaoi ax-mp )
 ACFZAGZCFZHZABIZCJZACJUDDACKLUAUFUCUAABCACMABCJCENOUCUECFUFUBUECABPQUECMR
 ST $.
 nfan1 $p |- F/ x ( ph /\ ps ) $=
 ( wa wn wi df-an nfnd nfim1 nfn nfxfr ) ABFABGZHZGCABIOCANCDABCEJKLM $.
 $}
 19.3t $p |- ( F/ x ph -> ( A. x ph <-> ph ) ) $=
 ( wnf wal sp nf5r impbid2 ) ABCABDAABEABFG $.
 ${
 19.3.1 $e |- F/ x ph $.
 19.3 $p |- ( A. x ph <-> ph ) $=
 ( wal sp nf5ri impbii ) ABDAABEABCFG $.
 $}
 ${
 19.9d.1 $e |- ( ps -> F/ x ph ) $.
 19.9d $p |- ( ps -> ( E. x ph -> ph ) ) $=
 ( wex wal nfrd sp syl6 ) BACEACFABACDGACHI $.
 $}
 19.9t $p |- ( F/ x ph -> ( E. x ph <-> ph ) ) $=
 ( wnf wex id 19.9d 19.8a impbid1 ) ABCZABDAAIBIEFABGH $.
 ${
 19.9.1 $e |- F/ x ph $.
 19.9 $p |- ( E. x ph <-> ph ) $=
 ( wnf wex wb 19.9t ax-mp ) ABDABEAFCABGH $.
 $}
 19.21t $p |- ( F/ x ph -> ( A. x ( ph -> ps ) <-> ( ph -> A. x ps ) ) ) $=
 ( wnf wex wal wi 19.38a 19.9t imbi1d bitr3d ) ACDZACEZBCFZGABGCFANGABCHLMAN
 ACIJK $.
 ${
 19.21.1 $e |- F/ x ph $.
 19.21 $p |- ( A. x ( ph -> ps ) <-> ( ph -> A. x ps ) ) $=
 ( wnf wi wal wb 19.21t ax-mp ) ACEABFCGABCGFHDABCIJ $.
 $}
 ${
 stdpc5.1 $e |- F/ x ph $.
 stdpc5 $p |- ( A. x ( ph -> ps ) -> ( ph -> A. x ps ) ) $=
 ( wi wal 19.21 biimpi ) ABECFABCFEABCDGH $.
 $}
 ${
 19.21-2.1 $e |- F/ x ph $.
 19.21-2.2 $e |- F/ y ph $.
 19.21-2 $p |- ( A. x A. y ( ph -> ps ) <-> ( ph -> A. x A. y ps ) ) $=
 ( wi wal 19.21 albii bitri ) ABGDHZCHABDHZGZCHAMCHGLNCABDFIJAMCEIK $.
 $}
 19.23t $p |- ( F/ x ps -> ( A. x ( ph -> ps ) <-> ( E. x ph -> ps ) ) ) $=
 ( wnf wex wal wi 19.38b 19.3t imbi2d bitr3d ) BCDZACEZBCFZGABGCFMBGABCHLNBM
 BCIJK $.
 ${
 19.23.1 $e |- F/ x ps $.
 19.23 $p |- ( A. x ( ph -> ps ) <-> ( E. x ph -> ps ) ) $=
 ( wnf wi wal wex wb 19.23t ax-mp ) BCEABFCGACHBFIDABCJK $.
 $}
 ${
 alimd.1 $e |- F/ x ph $.
 alimd.2 $e |- ( ph -> ( ps -> ch ) ) $.
 alimd $p |- ( ph -> ( A. x ps -> A. x ch ) ) $=
 ( nf5ri alimdh ) ABCDADEGFH $.
 $}
 ${
 alrimi.1 $e |- F/ x ph $.
 alrimi.2 $e |- ( ph -> ps ) $.
 alrimi $p |- ( ph -> A. x ps ) $=
 ( nf5ri alrimih ) ABCACDFEG $.
 $}
 ${
 alrimdd.1 $e |- F/ x ph $.
 alrimdd.2 $e |- ( ph -> F/ x ps ) $.
 alrimdd.3 $e |- ( ph -> ( ps -> ch ) ) $.
 alrimdd $p |- ( ph -> ( ps -> A. x ch ) ) $=
 ( wal nf5rd alimd syld ) ABBDHCDHABDFIABCDEGJK $.
 $}
 ${
 alrimd.1 $e |- F/ x ph $.
 alrimd.2 $e |- F/ x ps $.
 alrimd.3 $e |- ( ph -> ( ps -> ch ) ) $.
 alrimd $p |- ( ph -> ( ps -> A. x ch ) ) $=
 ( wnf a1i alrimdd ) ABCDEBDHAFIGJ $.
 $}
 ${
 eximd.1 $e |- F/ x ph $.
 eximd.2 $e |- ( ph -> ( ps -> ch ) ) $.
 eximd $p |- ( ph -> ( E. x ps -> E. x ch ) ) $=
 ( nf5ri eximdh ) ABCDADEGFH $.
 $}
 ${
 exlimi.1 $e |- F/ x ps $.
 exlimi.2 $e |- ( ph -> ps ) $.
 exlimi $p |- ( E. x ph -> ps ) $=
 ( wi wex 19.23 mpgbi ) ABFACGBFCABCDHEI $.
 $}
 ${
 exlimd.1 $e |- F/ x ph $.
 exlimd.2 $e |- F/ x ch $.
 exlimd.3 $e |- ( ph -> ( ps -> ch ) ) $.
 exlimd $p |- ( ph -> ( E. x ps -> ch ) ) $=
 ( wex eximd 19.9 imbitrdi ) ABDHCDHCABCDEGICDFJK $.
 $}
 ${
 exlimdd.1 $e |- F/ x ph $.
 exlimdd.2 $e |- F/ x ch $.
 exlimdd.3 $e |- ( ph -> E. x ps ) $.
 ${
 exlimimdd.4 $e |- ( ph -> ( ps -> ch ) ) $.
 exlimimdd $p |- ( ph -> ch ) $=
 ( wex exlimd mpd ) ABDICGABCDEFHJK $.
 $}
 ${
 exlimdd.4 $e |- ( ( ph /\ ps ) -> ch ) $.
 exlimdd $p |- ( ph -> ch ) $=
 ( ex exlimimdd ) ABCDEFGABCHIJ $.
 $}
 $}
 ${
 nexd.1 $e |- F/ x ph $.
 nexd.2 $e |- ( ph -> -. ps ) $.
 nexd $p |- ( ph -> -. E. x ps ) $=
 ( nf5ri nexdh ) ABCACDFEG $.
 $}
 ${
 albid.1 $e |- F/ x ph $.
 albid.2 $e |- ( ph -> ( ps <-> ch ) ) $.
 albid $p |- ( ph -> ( A. x ps <-> A. x ch ) ) $=
 ( nf5ri albidh ) ABCDADEGFH $.
 exbid $p |- ( ph -> ( E. x ps <-> E. x ch ) ) $=
 ( nf5ri exbidh ) ABCDADEGFH $.
 nfbidf $p |- ( ph -> ( F/ x ps <-> F/ x ch ) ) $=
 ( wex wal wi wnf exbid albid imbi12d df-nf 3bitr4g ) ABDGZBDHZICDGZCDHZIB
 DJCDJAPRQSABCDEFKABCDEFLMBDNCDNO $.
 $}
 ${
 19.16.1 $e |- F/ x ph $.
 19.16 $p |- ( A. x ( ph <-> ps ) -> ( ph <-> A. x ps ) ) $=
 ( wal wb 19.3 albi bitr3id ) AACEABFCEBCEACDGABCHI $.
 $}
 ${
 19.17.1 $e |- F/ x ps $.
 19.17 $p |- ( A. x ( ph <-> ps ) -> ( A. x ph <-> ps ) ) $=
 ( wb wal albi 19.3 bitrdi ) ABECFACFBCFBABCGBCDHI $.
 $}
 ${
 19.27.1 $e |- F/ x ps $.
 19.27 $p |- ( A. x ( ph /\ ps ) <-> ( A. x ph /\ ps ) ) $=
 ( wa wal 19.26 19.3 anbi2i bitri ) ABECFACFZBCFZEKBEABCGLBKBCDHIJ $.
 $}
 ${
 19.28.1 $e |- F/ x ph $.
 19.28 $p |- ( A. x ( ph /\ ps ) <-> ( ph /\ A. x ps ) ) $=
 ( wa wal 19.26 19.3 bianbi ) ABECFACFBCFAABCGACDHI $.
 $}
 ${
 19.19.1 $e |- F/ x ph $.
 19.19 $p |- ( A. x ( ph <-> ps ) -> ( ph <-> E. x ps ) ) $=
 ( wex wb wal 19.9 exbi bitr3id ) AACEABFCGBCEACDHABCIJ $.
 $}
 ${
 19.36.1 $e |- F/ x ps $.
 19.36 $p |- ( E. x ( ph -> ps ) <-> ( A. x ph -> ps ) ) $=
 ( wi wex wal 19.35 19.9 imbi2i bitri ) ABECFACGZBCFZELBEABCHMBLBCDIJK $.
 19.36i.2 $e |- E. x ( ph -> ps ) $.
 19.36i $p |- ( A. x ph -> ps ) $=
 ( wi wex wal 19.36 mpbi ) ABFCGACHBFEABCDIJ $.
 $}
 ${
 19.37.1 $e |- F/ x ph $.
 19.37 $p |- ( E. x ( ph -> ps ) <-> ( ph -> E. x ps ) ) $=
 ( wi wex wal 19.35 19.3 imbi1i bitri ) ABECFACGZBCFZEAMEABCHLAMACDIJK $.
 $}
 ${
 19.32.1 $e |- F/ x ph $.
 19.32 $p |- ( A. x ( ph \/ ps ) <-> ( ph \/ A. x ps ) ) $=
 ( wn wi wal wo nfn 19.21 df-or albii 3bitr4i ) AEZBFZCGNBCGZFABHZCGAPHNBC
 ACDIJQOCABKLAPKM $.
 $}
 ${
 19.31.1 $e |- F/ x ps $.
 19.31 $p |- ( A. x ( ph \/ ps ) <-> ( A. x ph \/ ps ) ) $=
 ( wo wal 19.32 orcom albii 3bitr4i ) BAEZCFBACFZEABEZCFLBEBACDGMKCABHILBH
 J $.
 $}
 ${
 19.41.1 $e |- F/ x ps $.
 19.41 $p |- ( E. x ( ph /\ ps ) <-> ( E. x ph /\ ps ) ) $=
 ( wa wex 19.40 19.9 anbi2i sylib pm3.21 eximd impcom impbii ) ABEZCFZACFZ
 BEZPQBCFZERABCGSBQBCDHIJBQPBAOCDBAKLMN $.
 $}
 ${
 19.42.1 $e |- F/ x ph $.
 19.42 $p |- ( E. x ( ph /\ ps ) <-> ( ph /\ E. x ps ) ) $=
 ( wa wex 19.41 exancom ancom 3bitr4i ) BAECFBCFZAEABECFAKEBACDGABCHAKIJ
 $.
 $}
 ${
 19.44.1 $e |- F/ x ps $.
 19.44 $p |- ( E. x ( ph \/ ps ) <-> ( E. x ph \/ ps ) ) $=
 ( wo wex 19.43 19.9 orbi2i bitri ) ABECFACFZBCFZEKBEABCGLBKBCDHIJ $.
 $}
 ${
 19.45.1 $e |- F/ x ph $.
 19.45 $p |- ( E. x ( ph \/ ps ) <-> ( ph \/ E. x ps ) ) $=
 ( wo wex 19.43 19.9 orbi1i bitri ) ABECFACFZBCFZEALEABCGKALACDHIJ $.
 $}
 ${
 $d x y $.
 spimfv.nf $e |- F/ x ps $.
 spimfv.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 spimfv $p |- ( A. x ph -> ps ) $=
 ( weq wi ax6ev eximii 19.36i ) ABCECDGABHCCDIFJK $.
 $}
 ${
 $d x y $.
 chvarfv.nf $e |- F/ x ps $.
 chvarfv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 chvarfv.2 $e |- ph $.
 chvarfv $p |- ps $=
 ( weq biimpd spimfv mpg ) ABCABCDECDHABFIJGK $.
 $}
 ${
 $d x y $. $d y ph $.
 cbv3v2.nf $e |- F/ x ps $.
 cbv3v2.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 cbv3v2 $p |- ( A. x ph -> A. y ps ) $=
 ( wal spimfv alrimiv ) ACGBDABCDEFHI $.
 $}
 ${
 $d x t $.
 sbalex $p |- ( E. x ( x = t /\ ph ) <-> A. x ( x = t -> ph ) ) $=
 ( weq wa wex wi wal nfe1 ax12ev2 alrimi equs4v impbii ) BCDZAEZBFZNAGZBHP
 QBOBIABCJKABCLM $.
 $}
 ${
 $d x t $.
 sb4av $p |- ( [ t / x ] A. t ph -> A. x ( x = t -> ph ) ) $=
 ( wal wsb weq wi sp sbimi sb6 sylib ) ACDZBCEABCEBCFAGBDLABCACHIABCJK $.
 $}
 ${
 sbimd.1 $e |- F/ x ph $.
 sbimd.2 $e |- ( ph -> ( ps -> ch ) ) $.
 sbimd $p |- ( ph -> ( [ y / x ] ps -> [ y / x ] ch ) ) $=
 ( wi wal wsb alrimi spsbim syl ) ABCHZDIBDEJCDEJHANDFGKBCDELM $.
 $}
 ${
 sbbid.1 $e |- F/ x ph $.
 sbbid.2 $e |- ( ph -> ( ps <-> ch ) ) $.
 sbbid $p |- ( ph -> ( [ y / x ] ps <-> [ y / x ] ch ) ) $=
 ( wb wal wsb alrimi spsbbi syl ) ABCHZDIBDEJCDEJHANDFGKBCDELM $.
 2sbbid.1 $e |- F/ y ph $.
 2sbbid $p |- ( ph -> ( [ t / x ] [ u / y ] ps
 <-> [ t / x ] [ u / y ] ch ) ) $=
 ( wsb sbbid ) ABEFKCEFKDGHABCEFJILL $.
 $}
 ${
 $d y x $. $d y t $. $d y ph $.
 sbequ1 $p |- ( x = t -> ( ph -> [ t / x ] ph ) ) $=
 ( vy weq wi wal wsb equeucl ax12v syl6 com23 alrimdv dfsb imbitrrdi ) BCE
 ZADCEZBDEZAFBGZFZDGABCHPATDPQASPQRASFBDCIABDJKLMABDCNO $.
 $}
 ${
 $d y x $. $d y t $. $d y ph $.
 sbequ2 $p |- ( x = t -> ( [ t / x ] ph -> ph ) ) $=
 ( vy wsb weq wex wal dfsb biimpi equvinva equcomi imim12i impcomd aleximi
 wi wa sp syl2im ax5e syl6com ) ABCEZBCFZADGZAUBDCFZBDFZAPZBHZPZDHZUCUFCDF
 ZQZDGUDUBUJABDCIJBCDKUIULADUIUKUFAUKUEUHUGCDLUGBRMNOSADTUA $.
 $}
 stdpc7 $p |- ( x = y -> ( [ x / y ] ph -> ph ) ) $=
 ( wsb wi sbequ2 equcoms ) ACBDAECBACBFG $.
 sbequ12 $p |- ( x = y -> ( ph <-> [ y / x ] ph ) ) $=
 ( weq wsb sbequ1 sbequ2 impbid ) BCDAABCEABCFABCGH $.
 sbequ12r $p |- ( x = y -> ( [ x / y ] ph <-> ph ) ) $=
 ( wsb wb weq sbequ12 bicomd equcoms ) ACBDZAECBCBFAJACBGHI $.
 ${
 $d x y $. $d x ph $.
 sbelx $p |- ( ph <-> E. x ( x = y /\ [ x / y ] ph ) ) $=
 ( weq wsb wa wex sbequ12r equsexvw bicomi ) BCDACBEZFBGAKABCABCHIJ $.
 $}
 sbequ12a $p |- ( x = y -> ( [ y / x ] ph <-> [ x / y ] ph ) ) $=
 ( weq wsb sbequ12r sbequ12 bitr2d ) BCDACBEAABCEABCFABCGH $.
 sbid $p |- ( [ x / x ] ph <-> ph ) $=
 ( weq wsb wb equid sbequ12r ax-mp ) BBCABBDAEBFABBGH $.
 ${
 $d x y $.
 sbcov $p |- ( [ y / x ] [ x / y ] ph <-> [ y / x ] ph ) $=
 ( wsb sbequ12r sbbiiev ) ACBDABCABCEF $.
 $}
 ${
 $d x y $.
 sb6a $p |- ( [ y / x ] ph <-> A. x ( x = y -> [ x / y ] ph ) ) $=
 ( wsb weq wi wal sbcov sb6 bitr3i ) ABCDACBDZBCDBCEKFBGABCHKBCIJ $.
 $}
 ${
 $d t x $. $d x ph $.
 sbid2vw $p |- ( [ t / x ] [ x / t ] ph <-> ph ) $=
 ( wsb sbequ12r sbievw ) ACBDABCABCEF $.
 $}
 ${
 $d w x y $. $d w z $. $d w ph $.
 axc16g $p |- ( A. x x = y -> ( ph -> A. z ph ) ) $=
 ( vw weq wal wi aevlem ax12v sps pm2.27 al2imi syld syl ) BCFBGDEFZDGZAAD
 GZHBCDEIQAPAHZDGZRPATHDADEJKPSADPALMNO $.
 $}
 ${
 $d x y $.
 axc16 $p |- ( A. x x = y -> ( ph -> A. x ph ) ) $=
 ( axc16g ) ABCBD $.
 $}
 ${
 $d x y $.
 axc16gb $p |- ( A. x x = y -> ( ph <-> A. z ph ) ) $=
 ( weq wal axc16g sp impbid1 ) BCEBFAADFABCDGADHI $.
 $}
 ${
 $d x y $.
 axc16nf $p |- ( A. x x = y -> F/ z ph ) $=
 ( weq wal wex wn wi axc16g eximal sylibr syld nfd ) BCEBFZADOADGZAADFOAHZ
 QDFIPAIQBCDJAADKLABCDJMN $.
 $}
 ${
 $d x y $.
 axc11v $p |- ( A. x x = y -> ( A. x ph -> A. y ph ) ) $=
 ( weq wal axc16g spsd ) BCDBEAACEBABCCFG $.
 axc11rv $p |- ( A. x x = y -> ( A. y ph -> A. x ph ) ) $=
 ( weq wal axc16 spsd ) BCDBEAABECABCFG $.
 $}
 drsb2 $p |- ( A. x x = y -> ( [ x / z ] ph <-> [ y / z ] ph ) ) $=
 ( weq wsb wb sbequ sps ) BCEADBFADCFGBABCDHI $.
 ${
 $d x y $.
 equsalv.nf $e |- F/ x ps $.
 equsalv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 equsalv $p |- ( A. x ( x = y -> ph ) <-> ps ) $=
 ( weq wi wal wex 19.23 pm5.74i albii ax6ev a1bi 3bitr4i ) CDGZBHZCIQCJZBH
 QAHZCIBQBCEKTRCQABFLMSBCDNOP $.
 equsexv $p |- ( E. x ( x = y /\ ph ) <-> ps ) $=
 ( weq wa wex biimpa exlimi wi wal equsalv equs4v sylbir impbii ) CDGZAHZC
 IZBSBCERABFJKBRALCMTABCDEFNACDOPQ $.
 $}
 sbft $p |- ( F/ x ph -> ( [ y / x ] ph <-> ph ) ) $=
 ( wnf wsb wex spsbe 19.9t imbitrid wal nf5r stdpc4 syl6 impbid ) ABDZABCEZA
 PABFOAABCGABHIOAABJPABKABCLMN $.
 ${
 sbf.1 $e |- F/ x ph $.
 sbf $p |- ( [ y / x ] ph <-> ph ) $=
 ( wnf wsb wb sbft ax-mp ) ABEABCFAGDABCHI $.
 $}
 sbf2 $p |- ( [ y / x ] A. x ph <-> A. x ph ) $=
 ( wal nfa1 sbf ) ABDBCABEF $.
 ${
 sbh.1 $e |- ( ph -> A. x ph ) $.
 sbh $p |- ( [ y / x ] ph <-> ph ) $=
 ( nf5i sbf ) ABCABDEF $.
 $}
 ${
 $d x y $.
 hbs1 $p |- ( [ y / x ] ph -> A. x [ y / x ] ph ) $=
 ( wsb nfs1v nf5ri ) ABCDBABCEF $.
 $}
 ${
 nfs1f.1 $e |- F/ x ph $.
 nfs1f $p |- F/ x [ y / x ] ph $=
 ( wsb sbf nfxfr ) ABCEABABCDFDG $.
 $}
 ${
 $d x y $.
 sb5 $p |- ( [ y / x ] ph <-> E. x ( x = y /\ ph ) ) $=
 ( wsb weq wi wal wa wex sb6 sbalex bitr4i ) ABCDBCEZAFBGMAHBIABCJABCKL $.
 equs5av $p |- ( E. x ( x = y /\ A. y ph ) -> A. x ( x = y -> ph ) ) $=
 ( weq wal wa wi nfa1 ax12v2 spsd imp exlimi ) BCDZACEZFMAGZBEZBOBHMNPMAPC
 ABCIJKL $.
 $}
 ${
 $d x y z $. $d w y $.
 2sb5 $p |- ( [ z / x ] [ w / y ] ph <->
 E. x E. y ( ( x = z /\ y = w ) /\ ph ) ) $=
 ( wsb weq wa wex sb5 19.42v anass exbii anbi2i 3bitr4ri bitri ) ACEFZBDFB
 DGZQHZBIRCEGZHAHZCIZBIQBDJSUBBRTAHZHZCIRUCCIZHUBSRUCCKUAUDCRTALMQUERACEJN
 OMP $.
 $}
 ${
 $d y t $. $d y x $. $d y ph $.
 dfsb7 $p |- ( [ t / x ] ph <-> E. y ( y = t /\ E. x ( x = y /\ ph ) ) ) $=
 ( weq wi wal wa wex wsb sbalex anbi2i exbii dfsb 3bitr4ri ) CDEZBCEZAFBGZ
 HZCIPRFCGPQAHBIZHZCIABDJRCDKUASCTRPABCKLMABCDNO $.
 $}
 ${
 $d y t $. $d y x $. $d y ph $.
 sbn $p |- ( [ t / x ] -. ph <-> -. [ t / x ] ph ) $=
 ( vy wn wsb weq wi wal wa dfsb alinexa imbi2i albii dfsb7 xchbinxr 3bitri
 wex ) AEZBCFDCGZBDGZSHBIZHZDITUAAJBRZEZHZDIZABCFZESBDCKUCUFDUBUETUAABLMNU
 GTUDJDRUHTUDDLABDCOPQ $.
 $}
 ${
 $d x y $. $d x z $.
 sbex $p |- ( [ z / y ] E. x ph <-> E. x [ z / y ] ph ) $=
 ( wn wal wsb wex sbn sbalv xchbinx df-ex sbbii 3bitr4i ) AEZBFZEZCDGZACDG
 ZEZBFZEABHZCDGSBHRPCDGUAPCDIOTCDBACDIJKUBQCDABLMSBLN $.
 $}
 nf5 $p |- ( F/ x ph <-> A. x ( ph -> A. x ph ) ) $=
 ( wnf wex wal wi df-nf nfa1 19.23 bitr4i ) ABCABDABEZFAKFBEABGAKBABHIJ $.
 nf6 $p |- ( F/ x ph <-> A. x ( E. x ph -> ph ) ) $=
 ( wnf wex wal wi df-nf nfe1 19.21 bitr4i ) ABCABDZABEFKAFBEABGKABABHIJ $.
 ${
 nf5d.1 $e |- F/ x ph $.
 nf5d.2 $e |- ( ph -> ( ps -> A. x ps ) ) $.
 nf5d $p |- ( ph -> F/ x ps ) $=
 ( wal wi wnf alrimi nf5-1 syl ) ABBCFGZCFBCHALCDEIBCJK $.
 $}
 ${
 nf5diOLD.1 $e |- ( ph -> F/ x ph ) $.
 $( (New usage is discouraged.) $) 
 nf5diOLD $p |- F/ x ph $=
 ( wal nf5rd pm2.43i nf5i ) ABAABDAABCEFG $.
 $}
 ${
 19.9h.1 $e |- ( ph -> A. x ph ) $.
 19.9h $p |- ( E. x ph <-> ph ) $=
 ( nf5i 19.9 ) ABABCDE $.
 $}
 ${
 19.21h.1 $e |- ( ph -> A. x ph ) $.
 19.21h $p |- ( A. x ( ph -> ps ) <-> ( ph -> A. x ps ) ) $=
 ( nf5i 19.21 ) ABCACDEF $.
 $}
 ${
 19.23h.1 $e |- ( ps -> A. x ps ) $.
 19.23h $p |- ( A. x ( ph -> ps ) <-> ( E. x ph -> ps ) ) $=
 ( nf5i 19.23 ) ABCBCDEF $.
 $}
 ${
 exlimih.1 $e |- ( ps -> A. x ps ) $.
 exlimih.2 $e |- ( ph -> ps ) $.
 exlimih $p |- ( E. x ph -> ps ) $=
 ( nf5i exlimi ) ABCBCDFEG $.
 $}
 ${
 exlimdh.1 $e |- ( ph -> A. x ph ) $.
 exlimdh.2 $e |- ( ch -> A. x ch ) $.
 exlimdh.3 $e |- ( ph -> ( ps -> ch ) ) $.
 exlimdh $p |- ( ph -> ( E. x ps -> ch ) ) $=
 ( nf5i exlimd ) ABCDADEHCDFHGI $.
 $}
 ${
 $d x y $.
 equsalhw.1 $e |- ( ps -> A. x ps ) $.
 equsalhw.2 $e |- ( x = y -> ( ph <-> ps ) ) $.
 equsalhw $p |- ( A. x ( x = y -> ph ) <-> ps ) $=
 ( nf5i equsalv ) ABCDBCEGFH $.
 equsexhv $p |- ( E. x ( x = y /\ ph ) <-> ps ) $=
 ( nf5i equsexv ) ABCDBCEGFH $.
 $}
 hba1 $p |- ( A. x ph -> A. x A. x ph ) $=
 ( wal nfa1 nf5ri ) ABCBABDE $.
 hbnt $p |- ( A. x ( ph -> A. x ph ) -> ( -. ph -> A. x -. ph ) ) $=
 ( wal wi wn nf5-1 nfnd nf5rd ) AABCDBCZAEBIABABFGH $.
 ${
 hbn.1 $e |- ( ph -> A. x ph ) $.
 hbn $p |- ( -. ph -> A. x -. ph ) $=
 ( wal wi wn hbnt mpg ) AABDEAFZIBDEBABGCH $.
 $}
 ${
 hbnd.1 $e |- ( ph -> A. x ph ) $.
 hbnd.2 $e |- ( ph -> ( ps -> A. x ps ) ) $.
 hbnd $p |- ( ph -> ( -. ps -> A. x -. ps ) ) $=
 ( wal wi wn alrimih hbnt syl ) ABBCFGZCFBHZMCFGALCDEIBCJK $.
 $}
 ${
 hbim1.1 $e |- ( ph -> A. x ph ) $.
 hbim1.2 $e |- ( ph -> ( ps -> A. x ps ) ) $.
 hbim1 $p |- ( ( ph -> ps ) -> A. x ( ph -> ps ) ) $=
 ( wi wal a2i 19.21h sylibr ) ABFZABCGZFKCGABLEHABCDIJ $.
 $}
 ${
 hbimd.1 $e |- ( ph -> A. x ph ) $.
 hbimd.2 $e |- ( ph -> ( ps -> A. x ps ) ) $.
 hbimd.3 $e |- ( ph -> ( ch -> A. x ch ) ) $.
 hbimd $p |- ( ph -> ( ( ps -> ch ) -> A. x ( ps -> ch ) ) ) $=
 ( wi nf5dh nfimd nf5rd ) ABCHDABCDABDEFIACDEGIJK $.
 $}
 ${
 hbim.1 $e |- ( ph -> A. x ph ) $.
 hbim.2 $e |- ( ps -> A. x ps ) $.
 hbim $p |- ( ( ph -> ps ) -> A. x ( ph -> ps ) ) $=
 ( wal wi a1i hbim1 ) ABCDBBCFGAEHI $.
 $}
 ${
 hbOLD.1 $e |- ( ph -> A. x ph ) $.
 hbOLD.2 $e |- ( ps -> A. x ps ) $.
 $( (New usage is discouraged.) $) 
 hbanOLD $p |- ( ( ph /\ ps ) -> A. x ( ph /\ ps ) ) $=
 ( wa nf5i nfan nf5ri ) ABFCABCACDGBCEGHI $.
 hbOLD.3 $e |- ( ch -> A. x ch ) $.
 $( (New usage is discouraged.) $) 
 hb3anOLD $p |- ( ( ph /\ ps /\ ch ) -> A. x ( ph /\ ps /\ ch ) ) $=
 ( w3a nf5i nf3an nf5ri ) ABCHDABCDADEIBDFICDGIJK $.
 $}
 sbi2 $p |- ( ( [ y / x ] ph -> [ y / x ] ps ) -> [ y / x ] ( ph -> ps ) ) $=
 ( wsb wi wn sbn pm2.21 sbimi sylbir ax-1 ja ) ACDEZBCDEABFZCDEZNGAGZCDEPACD
 HQOCDABIJKBOCDBALJM $.
 sbim $p |- ( [ y / x ] ( ph -> ps ) <-> ( [ y / x ] ph -> [ y / x ] ps ) ) $=
 ( wi wsb sbi1 sbi2 impbii ) ABECDFACDFBCDFEABCDGABCDHI $.
 ${
 $d t x $. $d t y $. $d ps t $. $d ph t $.
 sbrim.1 $e |- F/ x ph $.
 sbrim $p |- ( [ y / x ] ( ph -> ps ) <-> ( ph -> [ y / x ] ps ) ) $=
 ( vt weq wi wal wsb bi2.04 albii 19.21 bitri imbi2i 19.21v bitr4i 3bitr4i
 dfsb ) FDGZCFGZABHZHZCIZHZFIATUABHZCIZHZHZFIZUBCDJABCDJZHZUEUIFUETAUGHZHU
 IUDUMTUDAUFHZCIUMUCUNCUAABKLAUFCEMNOTAUGKNLUBCFDSULAUHFIZHUJUKUOABCFDSOAU
 HFPQR $.
 $}
 ${
 sblim.1 $e |- F/ x ps $.
 sblim $p |- ( [ y / x ] ( ph -> ps ) <-> ( [ y / x ] ph -> ps ) ) $=
 ( wi wsb sbim sbf imbi2i bitri ) ABFCDGACDGZBCDGZFLBFABCDHMBLBCDEIJK $.
 $}
 sbor $p |- ( [ y / x ] ( ph \/ ps ) <-> ( [ y / x ] ph \/ [ y / x ] ps ) ) $=
 ( wn wi wsb wo sbim sbn imbi1i bitri df-or sbbii 3bitr4i ) AEZBFZCDGZACDGZE
 ZBCDGZFZABHZCDGSUAHRPCDGZUAFUBPBCDIUDTUAACDJKLUCQCDABMNSUAMO $.
 sbbi $p |- ( [ y / x ] ( ph <-> ps )
 <-> ( [ y / x ] ph <-> [ y / x ] ps ) ) $=
 ( wb wsb wi wa dfbi2 sbbii sbim anbi12i sban 3bitr4i bitri ) ABEZCDFABGZBAG
 ZHZCDFZACDFZBCDFZEZPSCDABIJQCDFZRCDFZHUAUBGZUBUAGZHTUCUDUFUEUGABCDKBACDKLQR
 CDMUAUBINO $.
 ${
 sblbis.1 $e |- ( [ y / x ] ph <-> ps ) $.
 sblbis $p |- ( [ y / x ] ( ch <-> ph ) <-> ( [ y / x ] ch <-> ps ) ) $=
 ( wb wsb sbbi bibi2i bitri ) CAGDEHCDEHZADEHZGLBGCADEIMBLFJK $.
 $}
 ${
 sbrbis.1 $e |- ( [ y / x ] ph <-> ps ) $.
 sbrbis $p |- ( [ y / x ] ( ph <-> ch ) <-> ( ps <-> [ y / x ] ch ) ) $=
 ( wb wsb sbbi bibi1i bitri ) ACGDEHADEHZCDEHZGBMGACDEILBMFJK $.
 $}
 ${
 sbrbif.1 $e |- F/ x ch $.
 sbrbif.2 $e |- ( [ y / x ] ph <-> ps ) $.
 sbrbif $p |- ( [ y / x ] ( ph <-> ch ) <-> ( ps <-> ch ) ) $=
 ( wb wsb sbrbis sbf bibi2i bitri ) ACHDEIBCDEIZHBCHABCDEGJNCBCDEFKLM $.
 $}
 ${
 $d x y $. $d x z $.
 sbnf $p |- ( [ z / y ] F/ x ph <-> F/ x [ z / y ] ph ) $=
 ( wnf wsb wex wal wi df-nf sbbii sbim sbex sbal imbi12i bitr4i 3bitri ) A
 BEZCDFABGZABHZIZCDFSCDFZTCDFZIZACDFZBEZRUACDABJKSTCDLUDUEBGZUEBHZIUFUBUGU
 CUHABCDMABCDNOUEBJPQ $.
 $}
 ${
 $d x y $.
 sbiev.1 $e |- F/ x ps $.
 sbiev.2 $e |- ( x = y -> ( ph <-> ps ) ) $.
 sbiev $p |- ( [ y / x ] ph <-> ps ) $=
 ( wsb sbbiiev sbf bitri ) ACDGBCDGBABCDFHBCDEIJ $.
 $}
 ${
 $d x y $.
 sbiedw.1 $e |- F/ x ph $.
 sbiedw.2 $e |- ( ph -> F/ x ch ) $.
 sbiedw.3 $e |- ( ph -> ( x = y -> ( ps <-> ch ) ) ) $.
 sbiedw $p |- ( ph -> ( [ y / x ] ps <-> ch ) ) $=
 ( wsb wi sbrim nfim1 weq wb com12 pm5.74d sbiev bitr3i pm5.74ri ) ABDEIZC
 ATJABJZDEIACJZABDEFKUAUBDEACDFGLDEMZABCAUCBCNHOPQRS $.
 $}
 axc7 $p |- ( -. A. x -. A. x ph -> ph ) $=
 ( wal wn sp hbn1 nsyl4 ) ABCZAHDBCABEABFG $.
 axc7e $p |- ( E. x A. x ph -> ph ) $=
 ( wal wex hbe1a 19.21bi ) ABCBDABABEF $.
 modal-b $p |- ( ph -> A. x -. A. x -. ph ) $=
 ( wn wal axc7 con4i ) ACZBDCBDAGBEF $.
 19.9ht $p |- ( A. x ( ph -> A. x ph ) -> ( E. x ph -> ph ) ) $=
 ( wal wi nf5-1 19.9d ) AAABCDBCBABEF $.
 axc4 $p |- ( A. x ( A. x ph -> ps ) -> ( A. x ph -> A. x ps ) ) $=
 ( wal wi wn sp con2i hbn1 con1i alimi 3syl alim syl5 ) ACDZOCDZOBECDBCDOOFZ
 CDZFZSCDPROQCGHQCISOCORACIJKLOBCMN $.
 ${
 axc4i.1 $e |- ( A. x ph -> ps ) $.
 axc4i $p |- ( A. x ph -> A. x ps ) $=
 ( wal nfa1 alrimi ) ACEBCACFDG $.
 $}
 ${
 nfal.1 $e |- F/ x ph $.
 nfal $p |- F/ x A. y ph $=
 ( wal nf5ri hbal nf5i ) ACEBABCABDFGH $.
 $}
 ${
 nfex.1 $e |- F/ x ph $.
 nfex $p |- F/ x E. y ph $=
 ( wex wn wal df-ex nfn nfal nfxfr ) ACEAFZCGZFBACHMBLBCABDIJIK $.
 $}
 ${
 hbex.1 $e |- ( ph -> A. x ph ) $.
 hbex $p |- ( E. y ph -> A. x E. y ph ) $=
 ( wex nf5i nfex nf5ri ) ACEBABCABDFGH $.
 $}
 ${
 nfnf.1 $e |- F/ x ph $.
 nfnf $p |- F/ x F/ y ph $=
 ( wnf wex wal wi df-nf nfex nfal nfim nfxfr ) ACEACFZACGZHBACINOBABCDJABC
 DKLM $.
 $}
 19.12 $p |- ( E. x A. y ph -> A. y E. x ph ) $=
 ( wal wex nfexa2 sp eximi alrimi ) ACDZBEABECACBFJABACGHI $.
 ${
 nfald.1 $e |- F/ y ph $.
 nfald.2 $e |- ( ph -> F/ x ps ) $.
 nfald $p |- ( ph -> F/ x A. y ps ) $=
 ( wal wex 19.12 nfrd alimd ax-11 syl56 nfd ) ABDGZCOCHBCHZDGABCGZDGOCGBCD
 IAPQDEABCFJKBDCLMN $.
 nfexd $p |- ( ph -> F/ x E. y ps ) $=
 ( wex wn wal df-ex nfnd nfald nfxfrd ) BDGBHZDIZHACBDJAOCANCDEABCFKLKM $.
 $}
 ${
 $d w x z $. $d w y z $. $d w ph $.
 nfsbv.nf $e |- F/ z ph $.
 nfsbv $p |- F/ z [ y / x ] ph $=
 ( wsb nf5ri hbsbw nf5i ) ABCFDABCDADEGHI $.
 $}
 ${
 $d x z $. $d y z $.
 sbco2v.1 $e |- F/ z ph $.
 sbco2v $p |- ( [ y / z ] [ z / x ] ph <-> [ y / x ] ph ) $=
 ( wsb nfsbv sbequ sbiev ) ABDFABCFDCABCDEGADCBHI $.
 $}
 ${
 aaan.1 $e |- F/ y ph $.
 aaan.2 $e |- F/ x ps $.
 aaan $p |- ( A. x A. y ( ph /\ ps ) <-> ( A. x ph /\ A. y ps ) ) $=
 ( wa wal 19.26-2 19.3 albii alcom bitri anbi12i ) ABGDHCHADHZCHZBDHZCHZGA
 CHZQGABCDIPSRQOACADEJKRBCHZDHQBCDLTBDBCFJKMNM $.
 $}
 ${
 eeor.1 $e |- F/ y ph $.
 eeor.2 $e |- F/ x ps $.
 eeor $p |- ( E. x E. y ( ph \/ ps ) <-> ( E. x ph \/ E. y ps ) ) $=
 ( wo wex 19.43 exbii 19.9 excom bitri orbi12i ) ABGDHZCHADHZBDHZGZCHZACHZ
 QGZORCABDIJSPCHZQCHZGUAPQCIUBTUCQPACADEKJUCBCHZDHQBCDLUDBDBCFKJMNMM $.
 $}
 ${
 $d x y $.
 cbv3v.nf1 $e |- F/ y ph $.
 cbv3v.nf2 $e |- F/ x ps $.
 cbv3v.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 cbv3v $p |- ( A. x ph -> A. y ps ) $=
 ( wal nf5ri hbal spimfv alrimih ) ACHBDADCADEIJABCDFGKL $.
 $}
 ${
 $d x y $.
 cbv1v.1 $e |- F/ x ph $.
 cbv1v.2 $e |- F/ y ph $.
 cbv1v.3 $e |- ( ph -> F/ y ps ) $.
 cbv1v.4 $e |- ( ph -> F/ x ch ) $.
 cbv1v.5 $e |- ( ph -> ( x = y -> ( ps -> ch ) ) ) $.
 cbv1v $p |- ( ph -> ( A. x ps -> A. y ch ) ) $=
 ( wal wi nfim1 weq com12 a2d cbv3v 19.21 3imtr3i pm2.86i ) ABDKZCEKZABLZD
 KACLZEKAUALAUBLUCUDDEABEGHMACDFIMDENZABCAUEBCLJOPQABDFRACEGRST $.
 $}
 ${
 $d x y $.
 cbv2w.1 $e |- F/ x ph $.
 cbv2w.2 $e |- F/ y ph $.
 cbv2w.3 $e |- ( ph -> F/ y ps ) $.
 cbv2w.4 $e |- ( ph -> F/ x ch ) $.
 cbv2w.5 $e |- ( ph -> ( x = y -> ( ps <-> ch ) ) ) $.
 cbv2w $p |- ( ph -> ( A. x ps <-> A. y ch ) ) $=
 ( wal weq wb wi biimp syl6 cbv1v equcomi biimpr syl56 impbid ) ABDKCEKABC
 DEFGHIADELZBCMZBCNJBCOPQACBEDGFIHEDLUBAUCCBNEDRJBCSTQUA $.
 $}
 ${
 $d x ph $. $d x ch $. $d x y $.
 cbvaldw.1 $e |- F/ y ph $.
 cbvaldw.2 $e |- ( ph -> F/ y ps ) $.
 cbvaldw.3 $e |- ( ph -> ( x = y -> ( ps <-> ch ) ) ) $.
 cbvaldw $p |- ( ph -> ( A. x ps <-> A. y ch ) ) $=
 ( nfv nfvd cbv2w ) ABCDEADIFGACDJHK $.
 cbvexdw $p |- ( ph -> ( E. x ps <-> E. y ch ) ) $=
 ( wex wn wal nfnd weq wb notbi imbitrdi cbvaldw alnex 3bitr3g con4bid ) A
 BDIZCEIZABJZDKCJZEKUAJUBJAUCUDDEFABEGLADEMBCNUCUDNHBCOPQBDRCERST $.
 $}
 ${
 $d x y $.
 cbv3hv.nf1 $e |- ( ph -> A. y ph ) $.
 cbv3hv.nf2 $e |- ( ps -> A. x ps ) $.
 cbv3hv.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 cbv3hv $p |- ( A. x ph -> A. y ps ) $=
 ( nf5i cbv3v ) ABCDADEHBCFHGI $.
 $}
 ${
 $d x y $.
 cbvalv1.nf1 $e |- F/ y ph $.
 cbvalv1.nf2 $e |- F/ x ps $.
 cbvalv1.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbvalv1 $p |- ( A. x ph <-> A. y ps ) $=
 ( wal weq biimpd cbv3v wi biimprd equcoms impbii ) ACHBDHABCDEFCDIZABGJKB
 ADCFEBALCDPABGMNKO $.
 cbvexv1 $p |- ( E. x ph <-> E. y ps ) $=
 ( wex wn wal nfn weq notbid cbvalv1 alnex 3bitr3i con4bii ) ACHZBDHZAIZCJ
 BIZDJRISITUACDADEKBCFKCDLABGMNACOBDOPQ $.
 $}
 ${
 $d x y z w $.
 cbval2v.1 $e |- F/ z ph $.
 cbval2v.2 $e |- F/ w ph $.
 cbval2v.3 $e |- F/ x ps $.
 cbval2v.4 $e |- F/ y ps $.
 cbval2v.5 $e |- ( ( x = z /\ y = w ) -> ( ph <-> ps ) ) $.
 cbval2v $p |- ( A. x A. y ph <-> A. z A. w ps ) $=
 ( wal nfal weq nfv wnf a1i wb ex cbv2w cbvalv1 ) ADLBFLCEAEDGMBCFIMCENZAB
 DFUBDOUBFOAFPUBHQBDPUBJQUBDFNABRKSTUA $.
 cbvex2v $p |- ( E. x E. y ph <-> E. z E. w ps ) $=
 ( wex wn wal nfn weq wa notbid cbval2v 2nexaln 3bitr4i con4bii ) ADLCLZBF
 LELZAMZDNCNBMZFNENUCMUDMUEUFCDEFAEGOAFHOBCIOBDJOCEPDFPQABKRSACDTBEFTUAUB
 $.
 $}
 ${
 $d x z $. $d y z $.
 dvelimhw.1 $e |- ( ph -> A. x ph ) $.
 dvelimhw.2 $e |- ( ps -> A. z ps ) $.
 dvelimhw.3 $e |- ( z = y -> ( ph <-> ps ) ) $.
 dvelimhw.4 $e |- ( -. A. x x = y -> ( y = z -> A. x y = z ) ) $.
 dvelimhw $p |- ( -. A. x x = y -> ( ps -> A. x ps ) ) $=
 ( weq wal wn wi wnf nfv equcom nfna1 nf5d nfxfrd nf5i a1i nfimd equsalhw
 nfald nfbii sylib nf5rd ) CDJZCKLZBCUIEDJZAMZEKZCNBCNUIUKCEUIEOUIUJACUJDE
 JZUICEDPUIUMCUHCQIRSACNUIACFTUAUBUDULBCABEDGHUCUEUFUG $.
 $}
 ${
 $d ph y $. $d ps x $.
 pm11.53 $p |- ( A. x A. y ( ph -> ps ) <-> ( E. x ph -> A. y ps ) ) $=
 ( wi wal wex 19.21v albii nfv nfal 19.23 bitri ) ABEDFZCFABDFZEZCFACGOENP
 CABDHIAOCBCDBCJKLM $.
 $}
 ${
 $d x ps $. $d y ph $.
 19.12vv $p |- ( E. x A. y ( ph -> ps ) <-> A. y E. x ( ph -> ps ) ) $=
 ( wi wal wex 19.21v exbii nfv nfal 19.36 19.36v albii 19.21 bitr2i 3bitri
 ) ABEZDFZCGABDFZEZCGACFZTEZRCGZDFZSUACABDHIATCBCDBCJKLUEUBBEZDFUCUDUFDABC
 MNUBBDADCADJKOPQ $.
 $}
 ${
 eean.1 $e |- F/ y ph $.
 eean.2 $e |- F/ x ps $.
 eean $p |- ( E. x E. y ( ph /\ ps ) <-> ( E. x ph /\ E. y ps ) ) $=
 ( wa wex 19.42 exbii nfex 19.41 bitri ) ABGDHZCHABDHZGZCHACHOGNPCABDEIJAO
 CBCDFKLM $.
 $}
 ${
 $d y ph $. $d x ps $.
 eeanv $p |- ( E. x E. y ( ph /\ ps ) <-> ( E. x ph /\ E. y ps ) ) $=
 ( nfv eean ) ABCDADEBCEF $.
 $}
 ${
 $d y ph $. $d z ph $. $d x ps $. $d z ps $. $d x ch $. $d y ch $.
 eeeanv $p |- ( E. x E. y E. z ( ph /\ ps /\ ch ) <->
 ( E. x ph /\ E. y ps /\ E. z ch ) ) $=
 ( wa wex w3a eeanv anbi1i df-3an exbii 19.42v bitri 2exbii nfv nfex 19.41
 3bitri 3bitr4i ) ABGZEHZDHZCFHZGZADHZBEHZGZUEGABCIZFHZEHDHZUGUHUEIUDUIUEA
 BDEJKULUBUEGZEHZDHUCUEGZDHUFUKUMDEUKUBCGZFHUMUJUPFABCLMUBCFNOPUNUODUBUEEC
 EFCEQRSMUCUEDCDFCDQRSTUGUHUELUA $.
 $}
 ${
 $d z ph $. $d w ph $. $d x ps $. $d y ps $.
 ee4anv $p |- ( E. x E. y E. z E. w ( ph /\ ps ) <->
 ( E. x E. y ph /\ E. z E. w ps ) ) $=
 ( wa wex excom exbii eeanv 2exbii nfv nfex eean 3bitri ) ABGFHZEHDHZCHQDH
 ZEHZCHADHZBFHZGZEHCHUACHUBEHGRTCQDEIJSUCCEABDFKLUAUBCEAEDAEMNBCFBCMNOP $.
 $}
 ${
 $d ph y $. $d x y $.
 sb8v $p |- ( A. x ph <-> A. y [ y / x ] ph ) $=
 ( wsb wal weq wi sb6 albii alcom equcom imbi1i equsv bitri 3bitrri ) ABCD
 ZCEBCFZAGZBEZCERCEZBEABEPSCABCHIRCBJTABTCBFZAGZCEARUBCQUAABCKLIACBMNIO $.
 $}
 ${
 $d x y $.
 sb8f.nf $e |- F/ y ph $.
 sb8f $p |- ( A. x ph <-> A. y [ y / x ] ph ) $=
 ( wsb wal weq wi sb6 albii alcom sbf equcom imbi1i 3bitr3ri 3bitrri ) ABC
 EZCFBCGZAHZBFZCFSCFZBFABFQTCABCIJSCBKUAABACBECBGZAHZCFAUAACBIACBDLUCSCUBR
 ACBMNJOJP $.
 sb8ef $p |- ( E. x ph <-> E. y [ y / x ] ph ) $=
 ( wsb nfs1v sbequ12 cbvexv1 ) AABCEBCDABCFABCGH $.
 $}
 ${
 $d z x $. $d z w y $.
 2sb8ef.1 $e |- F/ w ph $.
 2sb8ef.2 $e |- F/ z ph $.
 2sb8ef $p |- ( E. x E. y ph <->
 E. z E. w [ z / x ] [ w / y ] ph ) $=
 ( wex wsb sb8ef exbii excom bitri nfsbv 3bitri ) ACHZBHZACEIZBHZEHZRBDIZD
 HZEHUAEHDHQREHZBHTPUCBACEFJKRBELMSUBERBDACEDGNJKUAEDLO $.
 $}
 ${
 $d x y $.
 sb6rfv.nf $e |- F/ y ph $.
 sb6rfv $p |- ( ph <-> A. y ( y = x -> [ y / x ] ph ) ) $=
 ( weq wsb wi wal sbequ12r equsalv bicomi ) CBEABCFZGCHALACBDACBIJK $.
 $}
 ${
 $d x y z $. $d y z ph $.
 sbnf2 $p |- ( F/ x ph
 <-> A. y A. z ( [ y / x ] ph <-> [ z / x ] ph ) ) $=
 ( wnf wa wsb wi wal wb wex nfv sb8ef imbi12i df-nf pm11.53v 3bitr4i alcom
 sb8v bitri anbi12i pm4.24 2albiim ) ABEZUDFABCGZABDGZHDICIZUFUEHZDICIZFUD
 UEUFJDICIUDUGUDUIABKZABIZHZUECKZUFDIZHUDUGUJUMUKUNABCACLMABDSNABOZUEUFCDP
 QUDUHCIDIZUIULUFDKZUECIZHUDUPUJUQUKURABDADLMABCSNUOUFUEDCPQUHDCRTUAUDUBUE
 UFCDUCQ $.
 $}
 ${
 $d x y $. $d y ph $.
 exsb $p |- ( E. x ph <-> E. y A. x ( x = y -> ph ) ) $=
 ( weq wi wal nfv nfa1 ax12v sp com12 impbid cbvexv1 ) ABCDZAEZBFZBCACGOBH
 NAPABCIPNAOBJKLM $.
 $}
 ${
 $d x y z $. $d y w $. $d z w ph $.
 2exsb $p |- ( E. x E. y ph <->
 E. z E. w A. x A. y ( ( x = z /\ y = w ) -> ph ) ) $=
 ( wex wsb weq wa wi wal nfv 2sb8ef 2sb6 2exbii bitri ) ACFBFACEGBDGZEFDFB
 DHCEHIAJCKBKZEFDFABCDEAELADLMQRDEABCDENOP $.
 $}
 ${
 $d y x $.
 sbbib.y $e |- F/ y ph $.
 sbbib.x $e |- F/ x ps $.
 sbbib $p |- ( A. y ( [ y / x ] ph <-> ps )
 <-> A. x ( ph <-> [ x / y ] ps ) ) $=
 ( wsb wb nfs1v nfbi weq sbequ12r sbequ12 bibi12d cbvalv1 ) ACDGZBHABDCGZH
 DCPBCACDIFJAQDEBDCIJDCKPABQADCLBDCMNO $.
 $}
 ${
 $d x ps $. $d y ph $. $d x y $.
 sbbibvv $p |- ( A. y ( [ y / x ] ph <-> ps )
 <-> A. x ( ph <-> [ x / y ] ps ) ) $=
 ( nfv sbbib ) ABCDADEBCEF $.
 $}
 ${
 $d x y w $. $d ph w $. $d ps w $. $d w z $.
 cbvsbvf.1 $e |- F/ y ph $.
 cbvsbvf.2 $e |- F/ x ps $.
 cbvsbvf.3 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbvsbvf $p |- ( [ z / x ] ph <-> [ z / y ] ps ) $=
 ( vw weq wi wal wsb nfv nfim equequ1 imbi12d cbvalv1 imbi2i dfsb 3bitr4i
 albii ) IEJZCIJZAKZCLZKZILUCDIJZBKZDLZKZILACEMBDEMUGUKIUFUJUCUEUICDUDADUD
 DNFOUHBCUHCNGOCDJUDUHABCDIPHQRSUBACIETBDIETUA $.
 $}
 ${
 $d x z $. $d y z $.
 $( (New usage is discouraged.) $) 
 cleljustALT $p |- ( x e. y <-> E. z ( z = x /\ z e. y ) ) $=
 ( weq wel wa wex ax-5 elequ1 equsexhv bicomi ) CADCBEZFCGABEZLMCAMCHCABIJ
 K $.
 $( (New usage is discouraged.) $) 
 cleljustALT2 $p |- ( x e. y <-> E. z ( z = x /\ z e. y ) ) $=
 ( weq wel wa wex nfv elequ1 equsexv bicomi ) CADCBEZFCGABEZLMCAMCHCABIJK
 $.
 $}
 $( (New usage is discouraged.) $) 
 equs5aALT $p |- ( E. x ( x = y /\ A. y ph ) -> A. x ( x = y -> ph ) ) $=
 ( weq wal wa wi nfa1 ax-12 imp exlimi ) BCDZACEZFLAGZBEZBNBHLMOABCIJK $.
 $( (New usage is discouraged.) $) 
 equs5eALT $p |- ( E. x ( x = y /\ ph ) -> A. x ( x = y -> E. y ph ) ) $=
 ( weq wa wex wi wal nfa1 hbe1 19.23bi ax-12 syl5 imp exlimi ) BCDZAEPACFZGZ
 BHZBRBIPASAQCHZPSATCACJKQBCLMNO $.
 axc11r $p |- ( A. y y = x -> ( A. x ph -> A. y ph ) ) $=
 ( weq wal wi ax-12 sps pm2.27 al2imi syld ) CBDZCEABEZLAFZCEZACELMOFCACBGHL
 NACLAIJK $.
 ${
 $d x y $.
 dral1v.1 $e |- ( A. x x = y -> ( ph <-> ps ) ) $.
 dral1v $p |- ( A. x x = y -> ( A. x ph <-> A. y ps ) ) $=
 ( weq wal hbaev albidh axc11v axc11rv impbid bitrd ) CDFCGZACGBCGZBDGZNAB
 CCDCHEINOPBCDJBCDKLM $.
 drex1v $p |- ( A. x x = y -> ( E. x ph <-> E. y ps ) ) $=
 ( weq wal wn wex notbid dral1v df-ex 3bitr4g ) CDFCGZAHZCGZHBHZDGZHACIBDI
 NPROQCDNABEJKJACLBDLM $.
 drnf1v $p |- ( A. x x = y -> ( F/ x ph <-> F/ y ps ) ) $=
 ( weq wal wex wi wnf drex1v dral1v imbi12d df-nf 3bitr4g ) CDFCGZACHZACGZ
 IBDHZBDGZIACJBDJPQSRTABCDEKABCDELMACNBDNO $.
 $}
 $( (New usage is discouraged.) $) 
 ax-13 $a |- ( -. x = y -> ( y = z -> A. x y = z ) ) $.
 ${
 $d x z $. $d y z $.
 $( (New usage is discouraged.) $) 
 ax13v $p |- ( -. x = y -> ( y = z -> A. x y = z ) ) $=
 ( ax-13 ) ABCD $.
 $}
 ${
 $d x z w $. $d y w $.
 $( (New usage is discouraged.) $) 
 ax13lem1 $p |- ( -. x = y -> ( z = y -> A. x z = y ) ) $=
 ( vw weq wa wex wal equvinva ax13v equeucl alimdv syl9 impd exlimdv syl5
 wn ) CBEZCDEZBDEZFZDGABEQZRAHZCBDIUBUAUCDUBSTUCUBTTAHSUCABDJSTRACBDKLMNOP
 $.
 $}
 ${
 $d x w $. $d z w $. $d y w $.
 $( (New usage is discouraged.) $) 
 ax13 $p |- ( -. x = y -> ( y = z -> A. x y = z ) ) $=
 ( vw weq wn wal wi wa wex equvinv ax13lem1 imp ax7v1 alanimi an4s exlimdv
 syl2an ex biimtrid ax13b mpbir ) ABEFZBCEZUDAGZHZHUCACEFZUFHHUCUGUFUDDBEZ
 DCEZIZDJUCUGIZUEBCDKUKUJUEDUKUJUEUCUHUGUIUEUCUHIUHAGZUIAGZUEUGUIIUCUHULAB
 DLMUGUIUMACDLMUHUIUDAUHUIUDDBCNMORPSQTSUEABCUAUB $.
 $}
 ${
 $d w x z $. $d w y $.
 $( (New usage is discouraged.) $) 
 ax13lem2 $p |- ( -. x = y -> ( E. x z = y -> z = y ) ) $=
 ( vw weq wn wex wi wal ax13lem1 equeucl eximi 19.36v syl9 alrimdv equequ2
 sylib equsalvw imbitrdi ) ABEFZCBEZAGZDBEZCDEZHZDIUATUBUEDTUCUCAIZUBUDABD
 JUBUEAGUFUDHUAUEACDBKLUCUDAMQNOUDUADBDBCPRS $.
 $}
 ${
 $d x z $.
 $( (New usage is discouraged.) $) 
 nfeqf2 $p |- ( -. A. x x = y -> F/ x z = y ) $=
 ( weq wal wex wnf exnal hbe1 ax13lem2 ax13lem1 syldc eximdh hbe1a syl6com
 wn nfd sylbir ) ABDZAEPSPZAFZCBDZAGSAHUAUBAUBAFZUAUBAEZAFUDUCTUDAUBAITUCU
 BUDABCJABCKLMUBANOQR $.
 $}
 ${
 $d x z $.
 $( (New usage is discouraged.) $) 
 dveeq2 $p |- ( -. A. x x = y -> ( z = y -> A. x z = y ) ) $=
 ( weq wal wn nfeqf2 nf5rd ) ABDAEFCBDAABCGH $.
 $}
 ${
 $d x z $.
 $( (New usage is discouraged.) $) 
 nfeqf1 $p |- ( -. A. x x = y -> F/ x y = z ) $=
 ( weq wal wn wnf nfeqf2 equcom nfbii sylib ) ABDAEFCBDZAGBCDZAGABCHLMACBI
 JK $.
 $}
 ${
 $d x z $.
 $( (New usage is discouraged.) $) 
 dveeq1 $p |- ( -. A. x x = y -> ( y = z -> A. x y = z ) ) $=
 ( weq wal wn nfeqf1 nf5rd ) ABDAEFBCDAABCGH $.
 $}
 ${
 $d x w $. $d y w $. $d z w $.
 $( (New usage is discouraged.) $) 
 nfeqf $p |- ( ( -. A. z z = x /\ -. A. z z = y ) -> F/ z x = y ) $=
 ( vw weq wal wn wa nfna1 nfan wex equvinva dveeq1 imp equtr2 alanimi an4s
 syl2an ex exlimdv syl5 nf5d ) CAEZCFGZCBEZCFGZHZABEZCUDUFCUCCIUECIJUHADEZ
 BDEZHZDKUGUHCFZABDLUGUKULDUGUKULUDUIUFUJULUDUIHUICFZUJCFZULUFUJHUDUIUMCAD
 MNUFUJUNCBDMNUIUJUHCABDOPRQSTUAUB $.
 $}
 $( (New usage is discouraged.) $) 
 axc9 $p |- ( -. A. z z = x -> ( -. A. z z = y
 -> ( x = y -> A. z x = y ) ) ) $=
 ( weq wal wn wi wa nfeqf nf5rd ex ) CADCEFZCBDCEFZABDZNCEGLMHNCABCIJK $.
 ${
 $d y w $. $d x w $.
 $( (New usage is discouraged.) $) 
 ax6e $p |- E. x x = y $=
 ( vw weq wex 19.8a wn wi wal ax13lem1 ax6ev equtr eximii syl6com exlimiiv
 19.35i pm2.61i ) ABDZRAEZRAFCBDZRGZSHCUATTAISABCJTRAACDTRHAACKACBLMPNCBKO
 Q $.
 $}
 $( (New usage is discouraged.) $) 
 ax6 $p |- -. A. x -. x = y $=
 ( weq wex wn wal ax6e df-ex mpbi ) ABCZADJEAFEABGJAHI $.
 $( (New usage is discouraged.) $) 
 axc10 $p |- ( A. x ( x = y -> A. x ph ) -> ph ) $=
 ( weq wal wi wn ax6 con3 al2imi mtoi axc7 syl ) BCDZABEZFZBEZOGZBEZGAQSNGZB
 EBCHPRTBNOIJKABLM $.
 $( (New usage is discouraged.) $) 
 spimt $p |- ( ( F/ x ps /\ A. x ( x = y -> ( ph -> ps ) ) ) ->
 ( A. x ph -> ps ) ) $=
 ( weq wi wal wex wnf ax6e exim mpi 19.35 sylib id 19.9d sylan9r ) CDEZABFZF
 CGZACGZBCHZBCIZBTSCHZUAUBFTRCHUDCDJRSCKLABCMNBUCCUCOPQ $.
 ${
 spim.1 $e |- F/ x ps $.
 spim.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 $( (New usage is discouraged.) $) 
 spim $p |- ( A. x ph -> ps ) $=
 ( weq wi ax6e eximii 19.36i ) ABCECDGABHCCDIFJK $.
 $}
 ${
 spimed.1 $e |- ( ch -> F/ x ph ) $.
 spimed.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 $( (New usage is discouraged.) $) 
 spimed $p |- ( ch -> ( ph -> E. x ps ) ) $=
 ( wal wex nf5rd weq wi ax6e eximii 19.35i syl6 ) CAADHBDICADFJABDDEKABLDD
 EMGNOP $.
 $}
 ${
 spime.1 $e |- F/ x ph $.
 spime.2 $e |- ( x = y -> ( ph -> ps ) ) $.
 $( (New usage is discouraged.) $) 
 spime $p |- ( ph -> E. x ps ) $=
 ( wex wi wtru wnf a1i spimed mptru ) ABCGHABICDACJIEKFLM $.
 $}
 ${
 $d x ps $.
 spimv.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 $( (New usage is discouraged.) $) 
 spimv $p |- ( A. x ph -> ps ) $=
 ( nfv spim ) ABCDBCFEG $.
 $( (New usage is discouraged.) $) 
 spimvALT $p |- ( A. x ph -> ps ) $=
 ( weq wi ax6e eximii 19.36iv ) ABCCDFABGCCDHEIJ $.
 $}
 ${
 $d x ph $.
 spimev.1 $e |- ( x = y -> ( ph -> ps ) ) $.
 $( (New usage is discouraged.) $) 
 spimev $p |- ( ph -> E. x ps ) $=
 ( nfv spime ) ABCDACFEG $.
 $}
 ${
 $d x ps $.
 spv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 spv $p |- ( A. x ph -> ps ) $=
 ( weq biimpd spimv ) ABCDCDFABEGH $.
 $}
 ${
 spei.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 spei.2 $e |- ps $.
 $( (New usage is discouraged.) $) 
 spei $p |- E. x ph $=
 ( weq ax6e mpbiri eximii ) CDGZACCDHKABFEIJ $.
 $}
 ${
 chvar.1 $e |- F/ x ps $.
 chvar.2 $e |- ( x = y -> ( ph <-> ps ) ) $.
 chvar.3 $e |- ph $.
 $( (New usage is discouraged.) $) 
 chvar $p |- ps $=
 ( weq biimpd spim mpg ) ABCABCDECDHABFIJGK $.
 $}
 ${
 $d x ps $.
 chvarv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 chvarv.2 $e |- ph $.
 $( (New usage is discouraged.) $) 
 chvarv $p |- ps $=
 ( nfv chvar ) ABCDBCGEFH $.
 $}
 ${
 cbv3.1 $e |- F/ y ph $.
 cbv3.2 $e |- F/ x ps $.
 cbv3.3 $e |- ( x = y -> ( ph -> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbv3 $p |- ( A. x ph -> A. y ps ) $=
 ( wal nf5ri hbal spim alrimih ) ACHBDADCADEIJABCDFGKL $.
 $}
 ${
 cbval.1 $e |- F/ y ph $.
 cbval.2 $e |- F/ x ps $.
 cbval.3 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbval $p |- ( A. x ph <-> A. y ps ) $=
 ( wal weq biimpd cbv3 wi biimprd equcoms impbii ) ACHBDHABCDEFCDIZABGJKBA
 DCFEBALCDPABGMNKO $.
 $( (New usage is discouraged.) $) 
 cbvex $p |- ( E. x ph <-> E. y ps ) $=
 ( wex wn wal nfn weq notbid cbval alnex 3bitr3i con4bii ) ACHZBDHZAIZCJBI
 ZDJRISITUACDADEKBCFKCDLABGMNACOBDOPQ $.
 $}
 ${
 $d y ph $. $d x ps $.
 cbvalv.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbvalv $p |- ( A. x ph <-> A. y ps ) $=
 ( nfv cbval ) ABCDADFBCFEG $.
 $( (New usage is discouraged.) $) 
 cbvexv $p |- ( E. x ph <-> E. y ps ) $=
 ( nfv cbvex ) ABCDADFBCFEG $.
 $}
 ${
 cbv1.1 $e |- F/ x ph $.
 cbv1.2 $e |- F/ y ph $.
 cbv1.3 $e |- ( ph -> F/ y ps ) $.
 cbv1.4 $e |- ( ph -> F/ x ch ) $.
 cbv1.5 $e |- ( ph -> ( x = y -> ( ps -> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 cbv1 $p |- ( ph -> ( A. x ps -> A. y ch ) ) $=
 ( wal wi nfim1 weq com12 a2d cbv3 19.21 3imtr3i pm2.86i ) ABDKZCEKZABLZDK
 ACLZEKAUALAUBLUCUDDEABEGHMACDFIMDENZABCAUEBCLJOPQABDFRACEGRST $.
 $}
 ${
 cbv2.1 $e |- F/ x ph $.
 cbv2.2 $e |- F/ y ph $.
 cbv2.3 $e |- ( ph -> F/ y ps ) $.
 cbv2.4 $e |- ( ph -> F/ x ch ) $.
 cbv2.5 $e |- ( ph -> ( x = y -> ( ps <-> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 cbv2 $p |- ( ph -> ( A. x ps <-> A. y ch ) ) $=
 ( wal weq wb wi biimp syl6 cbv1 equcomi biimpr syl56 impbid ) ABDKCEKABCD
 EFGHIADELZBCMZBCNJBCOPQACBEDGFIHEDLUBAUCCBNEDRJBCSTQUA $.
 $}
 ${
 cbv3h.1 $e |- ( ph -> A. y ph ) $.
 cbv3h.2 $e |- ( ps -> A. x ps ) $.
 cbv3h.3 $e |- ( x = y -> ( ph -> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbv3h $p |- ( A. x ph -> A. y ps ) $=
 ( nf5i cbv3 ) ABCDADEHBCFHGI $.
 $}
 ${
 cbv1h.1 $e |- ( ph -> ( ps -> A. y ps ) ) $.
 cbv1h.2 $e |- ( ph -> ( ch -> A. x ch ) ) $.
 cbv1h.3 $e |- ( ph -> ( x = y -> ( ps -> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 cbv1h $p |- ( A. x A. y ph -> ( A. x ps -> A. y ch ) ) $=
 ( wal nfa1 nfa2 wi 2sp syl nf5d weq cbv1 ) AEIZDIZBCDERDJZAEDKZSBEUASABBE
 ILADEMZFNOSCDTSACCDILUBGNOSADEPBCLLUBHNQ $.
 $}
 ${
 cbv2h.1 $e |- ( ph -> ( ps -> A. y ps ) ) $.
 cbv2h.2 $e |- ( ph -> ( ch -> A. x ch ) ) $.
 cbv2h.3 $e |- ( ph -> ( x = y -> ( ps <-> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 cbv2h $p |- ( A. x A. y ph -> ( A. x ps <-> A. y ch ) ) $=
 ( wal weq wb wi biimp syl6 cbv1h equcomi biimpr syl56 alcoms impbid ) AEI
 DIBDIZCEIZABCDEFGADEJZBCKZBCLHBCMNOAUBUALEDACBEDGFEDJUCAUDCBLEDPHBCQROST
 $.
 $}
 ${
 $d x ph $. $d x ch $.
 cbvald.1 $e |- F/ y ph $.
 cbvald.2 $e |- ( ph -> F/ y ps ) $.
 cbvald.3 $e |- ( ph -> ( x = y -> ( ps <-> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 cbvald $p |- ( ph -> ( A. x ps <-> A. y ch ) ) $=
 ( nfv nfvd cbv2 ) ABCDEADIFGACDJHK $.
 $( (New usage is discouraged.) $) 
 cbvexd $p |- ( ph -> ( E. x ps <-> E. y ch ) ) $=
 ( wex wn wal nfnd weq wb notbi imbitrdi cbvald alnex 3bitr3g con4bid ) AB
 DIZCEIZABJZDKCJZEKUAJUBJAUCUDDEFABEGLADEMBCNUCUDNHBCOPQBDRCERST $.
 $}
 ${
 $d ps y $. $d ch x $. $d ph x $. $d ph y $.
 cbvaldva.1 $e |- ( ( ph /\ x = y ) -> ( ps <-> ch ) ) $.
 $( (New usage is discouraged.) $) 
 cbvaldva $p |- ( ph -> ( A. x ps <-> A. y ch ) ) $=
 ( nfv nfvd weq wb ex cbvald ) ABCDEAEGABEHADEIBCJFKL $.
 $( (New usage is discouraged.) $) 
 cbvexdva $p |- ( ph -> ( E. x ps <-> E. y ch ) ) $=
 ( nfv nfvd weq wb ex cbvexd ) ABCDEAEGABEHADEIBCJFKL $.
 $}
 ${
 $d y x $. $d y z $. $d w x $. $d w z $.
 cbval2.1 $e |- F/ z ph $.
 cbval2.2 $e |- F/ w ph $.
 cbval2.3 $e |- F/ x ps $.
 cbval2.4 $e |- F/ y ps $.
 cbval2.5 $e |- ( ( x = z /\ y = w ) -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbval2 $p |- ( A. x A. y ph <-> A. z A. w ps ) $=
 ( wal nfal weq nfv wnf a1i wb ex cbv2 cbval ) ADLBFLCEAEDGMBCFIMCENZABDFU
 BDOUBFOAFPUBHQBDPUBJQUBDFNABRKSTUA $.
 $( (New usage is discouraged.) $) 
 cbvex2 $p |- ( E. x E. y ph <-> E. z E. w ps ) $=
 ( wex wn wal nfn weq wa notbid cbval2 2nexaln 3bitr4i con4bii ) ADLCLZBFL
 ELZAMZDNCNBMZFNENUCMUDMUEUFCDEFAEGOAFHOBCIOBDJOCEPDFPQABKRSACDTBEFTUAUB
 $.
 $}
 ${
 $d z w ph $. $d x y ps $. $d x w $. $d z y $.
 cbval2vv.1 $e |- ( ( x = z /\ y = w ) -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbval2vv $p |- ( A. x A. y ph <-> A. z A. w ps ) $=
 ( wal weq cbvaldva cbvalv ) ADHBFHCECEIABDFGJK $.
 $( (New usage is discouraged.) $) 
 cbvex2vv $p |- ( E. x E. y ph <-> E. z E. w ps ) $=
 ( wex weq cbvexdva cbvexv ) ADHBFHCECEIABDFGJK $.
 $}
 ${
 $v f $.
 $v g $.
 cbvex4v.vf $f setvar f $.
 cbvex4v.vg $f setvar g $.
 $d w z ch $. $d u v ph $. $d x y ps $. $d f g ps $. $d f w $.
 $d g z $. $d u v w z $. $d u w x z $. $d v w y z $. $d w x y z $.
 cbvex4v.1 $e |- ( ( x = v /\ y = u ) -> ( ph <-> ps ) ) $.
 cbvex4v.2 $e |- ( ( z = f /\ w = g ) -> ( ps <-> ch ) ) $.
 $( (New usage is discouraged.) $) 
 cbvex4v $p |- ( E. x E. y E. z E. w ph <-> E. v E. u E. f E. g ch ) $=
 ( wex weq wa 2exbidv cbvex2vv 2exbii bitri ) AGNFNZENDNBGNFNZINHNCKNJNZIN
 HNUAUBDEHIDHOEIOPABFGLQRUBUCHIBCFGJKMRST $.
 $}
 $( (New usage is discouraged.) $) 
 equs4 $p |- ( A. x ( x = y -> ph ) -> E. x ( x = y /\ ph ) ) $=
 ( weq wi wal wex wa ax6e exintr mpi ) BCDZAEBFLBGLAHBGBCILABJK $.
 ${
 equsal.1 $e |- F/ x ps $.
 equsal.2 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 equsal $p |- ( A. x ( x = y -> ph ) <-> ps ) $=
 ( weq wi wal wex 19.23 pm5.74i albii ax6e a1bi 3bitr4i ) CDGZBHZCIQCJZBHQ
 AHZCIBQBCEKTRCQABFLMSBCDNOP $.
 $( (New usage is discouraged.) $) 
 equsex $p |- ( E. x ( x = y /\ ph ) <-> ps ) $=
 ( weq wa wex biimpa exlimi wi wal equsal equs4 sylbir impbii ) CDGZAHZCIZ
 BSBCERABFJKBRALCMTABCDEFNACDOPQ $.
 $( (New usage is discouraged.) $) 
 equsexALT $p |- ( E. x ( x = y /\ ph ) <-> ps ) $=
 ( weq wa wex pm5.32i exbii ax6e 19.41 mpbiran bitri ) CDGZAHZCIPBHZCIZBQR
 CPABFJKSPCIBCDLPBCEMNO $.
 $}
 ${
 equsalh.1 $e |- ( ps -> A. x ps ) $.
 equsalh.2 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 equsalh $p |- ( A. x ( x = y -> ph ) <-> ps ) $=
 ( nf5i equsal ) ABCDBCEGFH $.
 $( (New usage is discouraged.) $) 
 equsexh $p |- ( E. x ( x = y /\ ph ) <-> ps ) $=
 ( nf5i equsex ) ABCDBCEGFH $.
 $}
 ${
 $d x z $. $d y z $. $d z ph $.
 $( (New usage is discouraged.) $) 
 axc15 $p |- ( -. A. x x = y ->
 ( x = y -> ( ph -> A. x ( x = y -> ph ) ) ) ) $=
 ( vz weq wal wn wex ax6ev dveeq2 ax12v equeuclr sps imim1d al2imi imim12d
 wi imim2d syl6mpi exlimdv mpi ) BCEZBFGZDCEZDHUBAUBAQZBFZQZQZDCIUCUDUHDUC
 UDUDBFZBDEZAUJAQZBFZQZQUHBCDJABDKUIUBUJUMUGUDUBUJQBDBCLZMUIULUFAUDUKUEBUD
 UBUJAUNNORPSTUA $.
 $}
 $( (New usage is discouraged.) $) 
 ax12 $p |- ( x = y -> ( A. y ph -> A. x ( x = y -> ph ) ) ) $=
 ( weq wal wi axc11r ala1 syl6 a1d wn sp axc15 syl7 pm2.61i ) BCDZBEZPACEZPA
 FBEZFZFQTPQRABESACBGAPBHIJRAQKPSACLABCMNO $.
 $( (New usage is discouraged.) $) 
 ax12b $p |- ( ( -. A. x x = y /\ x = y ) ->
 ( ph <-> A. x ( x = y -> ph ) ) ) $=
 ( weq wal wn wa wi axc15 imp sp com12 adantl impbid ) BCDZBEFZOGAOAHZBEZPOA
 RHABCIJORAHPROAQBKLMN $.
 $( (New usage is discouraged.) $) 
 ax13ALT $p |- ( -. x = y -> ( y = z -> A. x y = z ) ) $=
 ( weq wn wal wi sp con3i axc9 syl2im ax13b mpbir ) ABDZEZBCDZPAFZGZGOACDZEZ
 RGGONAFZETSAFZERUANNAHIUBSSAHIBCAJKQABCLM $.
 ${
 $d x z $. $d y z $.
 $( (New usage is discouraged.) $) 
 axc11n $p |- ( A. x x = y -> A. y y = x ) $=
 ( vz weq wal wn dveeq1 com12 axc11r aev syl6 syl9 ax6evr exlimiiv pm2.18d
 wi ) ABDAEZBADBEZACDZQRFZRPPCSTSBEZQRTSUABACGHQUASAERSBAIACBABJKLCAMNO $.
 $}
 $( (New usage is discouraged.) $) 
 aecom $p |- ( A. x x = y <-> A. y y = x ) $=
 ( weq wal axc11n impbii ) ABCADBACBDABEBAEF $.
 ${
 aecoms.1 $e |- ( A. x x = y -> ph ) $.
 $( (New usage is discouraged.) $) 
 aecoms $p |- ( A. y y = x -> ph ) $=
 ( weq wal aecom sylbi ) CBECFBCEBFACBGDH $.
 $}
 ${
 naecoms.1 $e |- ( -. A. x x = y -> ph ) $.
 $( (New usage is discouraged.) $) 
 naecoms $p |- ( -. A. y y = x -> ph ) $=
 ( weq wal aecom sylnbir ) CBECFBCEBFABCGDH $.
 $}
 $( (New usage is discouraged.) $) 
 axc11 $p |- ( A. x x = y -> ( A. x ph -> A. y ph ) ) $=
 ( wal wi axc11r aecoms ) ABDACDECBABCFG $.
 $( (New usage is discouraged.) $) 
 hbae $p |- ( A. x x = y -> A. z A. x x = y ) $=
 ( weq wal wi wn sp axc9 syl7 axc11r axc11 pm2.43i syl5 pm2.61ii axc4i ax-11
 syl ) ABDZAEZSCEZAETCESUAACADCEZCBDCEZTUAFTSUBGUCGUASAHABCIJSACKTSBEZUCUATU
 DSABLMSBCKNOPSACQR $.
 $( (New usage is discouraged.) $) 
 hbnae $p |- ( -. A. x x = y -> A. z -. A. x x = y ) $=
 ( weq wal hbae hbn ) ABDAECABCFG $.
 $( (New usage is discouraged.) $) 
 nfae $p |- F/ z A. x x = y $=
 ( weq wal hbae nf5i ) ABDAECABCFG $.
 $( (New usage is discouraged.) $) 
 nfnae $p |- F/ z -. A. x x = y $=
 ( weq wal nfae nfn ) ABDAECABCFG $.
 ${
 hbnaes.1 $e |- ( A. z -. A. x x = y -> ph ) $.
 $( (New usage is discouraged.) $) 
 hbnaes $p |- ( -. A. x x = y -> ph ) $=
 ( weq wal wn hbnae syl ) BCFBGHZKDGABCDIEJ $.
 $}
 ${
 $d x y z $. $d z ph $.
 axc16i.1 $e |- ( x = z -> ( ph <-> ps ) ) $.
 axc16i.2 $e |- ( ps -> A. x ps ) $.
 $( (New usage is discouraged.) $) 
 axc16i $p |- ( A. x x = y -> ( ph -> A. x ph ) ) $=
 ( weq wal wi nfv ax7 cbv3 spimvw equcomi syl syl5com alimdv mpcom alimi
 biimpcd nf5i biimprd syl6com 3syl ) CDHZCIEDHZEIZCEHZEIZAACIZJUFUGCEUFEKU
 GCKCEDLMUHECHZEIZUJUFUHUMUGUFECECDLNUFUGULEUFDCHZUGULCDOUGDEHUNULJEDODECL
 PQRSULUIEECOZTPAUJBEIUKAUIBEUIABFUARBAECBCGUBAEKULUIBAJUOUIABFUCPMUDUE $.
 $}
 ${
 $d x y $.
 $( (New usage is discouraged.) $) 
 axc16nfALT $p |- ( A. x x = y -> F/ z ph ) $=
 ( weq wal nfae axc16g nf5d ) BCEBFADBCDGABCDHI $.
 $}
 ${
 dral1.1 $e |- ( A. x x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 dral2 $p |- ( A. x x = y -> ( A. z ph <-> A. z ps ) ) $=
 ( weq wal nfae albid ) CDGCHABECDEIFJ $.
 $( (New usage is discouraged.) $) 
 dral1 $p |- ( A. x x = y -> ( A. x ph <-> A. y ps ) ) $=
 ( weq wal nfa1 albid axc11 axc11r impbid bitrd ) CDFZCGZACGBCGZBDGZOABCNC
 HEIOPQBCDJBDCKLM $.
 $( (New usage is discouraged.) $) 
 dral1ALT $p |- ( A. x x = y -> ( A. x ph <-> A. y ps ) ) $=
 ( weq wal dral2 axc11 axc11r impbid bitrd ) CDFCGZACGBCGZBDGZABCDCEHMNOBC
 DIBDCJKL $.
 $( (New usage is discouraged.) $) 
 drex1 $p |- ( A. x x = y -> ( E. x ph <-> E. y ps ) ) $=
 ( weq wal wn wex notbid dral1 df-ex 3bitr4g ) CDFCGZAHZCGZHBHZDGZHACIBDIN
 PROQCDNABEJKJACLBDLM $.
 $( (New usage is discouraged.) $) 
 drex2 $p |- ( A. x x = y -> ( E. z ph <-> E. z ps ) ) $=
 ( weq wal nfae exbid ) CDGCHABECDEIFJ $.
 $( (New usage is discouraged.) $) 
 drnf1 $p |- ( A. x x = y -> ( F/ x ph <-> F/ y ps ) ) $=
 ( weq wal wi wnf dral1 imbi12d nf5 3bitr4g ) CDFCGZAACGZHZCGBBDGZHZDGACIB
 DIPRCDNABOQEABCDEJKJACLBDLM $.
 $( (New usage is discouraged.) $) 
 drnf2 $p |- ( A. x x = y -> ( F/ z ph <-> F/ z ps ) ) $=
 ( weq wal nfae nfbidf ) CDGCHABECDEIFJ $.
 $}
 ${
 nfald2.1 $e |- F/ y ph $.
 nfald2.2 $e |- ( ( ph /\ -. A. x x = y ) -> F/ x ps ) $.
 $( (New usage is discouraged.) $) 
 nfald2 $p |- ( ph -> F/ x A. y ps ) $=
 ( weq wal wnf wn wa nfnae nfan nfald ex nfa1 biidd drnf1 mpbiri pm2.61d2
 ) ACDGCHZBDHZCIZAUAJZUCAUDKBCDAUDDECDDLMFNOUAUCUBDIBDPUBUBCDUAUBQRST $.
 $( (New usage is discouraged.) $) 
 nfexd2 $p |- ( ph -> F/ x E. y ps ) $=
 ( wex wn wal df-ex weq wa nfnd nfald2 nfxfrd ) BDGBHZDIZHACBDJAQCAPCDEACD
 KCIHLBCFMNMO $.
 $}
 ${
 exdistrf.1 $e |- ( -. A. x x = y -> F/ y ph ) $.
 $( (New usage is discouraged.) $) 
 exdistrf $p |- ( E. x E. y ( ph /\ ps ) -> E. x ( ph /\ E. y ps ) ) $=
 ( wa wex nfe1 weq wi 19.8a anim2i eximi biidd drex1 imbitrrid 19.40 19.9d
 wal wn anim1d syl56 pm2.61i exlimi ) ABFZDGZABDGZFZCGZCUHCHCDICSZUFUIJUFU
 IUJUHDGUEUHDBUGABDKLMUHUHCDUJUHNOPUFADGZUGFUJTZUHUIABDQULUKAUGAULDERUAUHC
 KUBUCUD $.
 $}
 ${
 dvelimf.1 $e |- F/ x ph $.
 dvelimf.2 $e |- F/ z ps $.
 dvelimf.3 $e |- ( z = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 dvelimf $p |- ( -. A. x x = y -> F/ x ps ) $=
 ( weq wi wal wn equsal bicomi nfnae wa wnf nfeqf ancoms a1i nfald2 nfxfrd
 nfimd ) BEDIZAJZEKZCDICKLZCUFBABEDGHMNUGUECECDEOUGCEICKLZPZUDACUHUGUDCQED
 CRSACQUIFTUCUAUB $.
 $}
 ${
 dvelimdf.1 $e |- F/ x ph $.
 dvelimdf.2 $e |- F/ z ph $.
 dvelimdf.3 $e |- ( ph -> F/ x ps ) $.
 dvelimdf.4 $e |- ( ph -> F/ z ch ) $.
 dvelimdf.5 $e |- ( ph -> ( z = y -> ( ps <-> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 dvelimdf $p |- ( ph -> ( -. A. x x = y -> F/ x ch ) ) $=
 ( weq wal wn wi wnf nfim1 wb com12 pm5.74d dvelimf pm5.5 nfbidf imbitrid
 ) DELDMNACOZDPACDPABOUEDEFABDGIQACFHJQFELZABCAUFBCRKSTUAAUECDGACUBUCUD $.
 $}
 ${
 dvelimh.1 $e |- ( ph -> A. x ph ) $.
 dvelimh.2 $e |- ( ps -> A. z ps ) $.
 dvelimh.3 $e |- ( z = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 dvelimh $p |- ( -. A. x x = y -> ( ps -> A. x ps ) ) $=
 ( weq wal wn nf5i dvelimf nf5rd ) CDICJKBCABCDEACFLBEGLHMN $.
 $}
 ${
 $d z ps $.
 dvelim.1 $e |- ( ph -> A. x ph ) $.
 dvelim.2 $e |- ( z = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 dvelim $p |- ( -. A. x x = y -> ( ps -> A. x ps ) ) $=
 ( ax-5 dvelimh ) ABCDEFBEHGI $.
 $}
 ${
 $d x ph $. $d z ps $.
 dvelimv.1 $e |- ( z = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 dvelimv $p |- ( -. A. x x = y -> ( ps -> A. x ps ) ) $=
 ( ax-5 dvelim ) ABCDEACGFH $.
 $}
 ${
 $d z ps $.
 dvelimnf.1 $e |- F/ x ph $.
 dvelimnf.2 $e |- ( z = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 dvelimnf $p |- ( -. A. x x = y -> F/ x ps ) $=
 ( nfv dvelimf ) ABCDEFBEHGI $.
 $}
 ${
 $d w x z $. $d w y $.
 $( (New usage is discouraged.) $) 
 dveeq2ALT $p |- ( -. A. x x = y -> ( z = y -> A. x z = y ) ) $=
 ( vw weq equequ2 dvelimv ) CDECBEABDDBCFG $.
 $}
 $( (New usage is discouraged.) $) 
 equvini $p |- ( x = y -> E. z ( x = z /\ z = y ) ) $=
 ( weq wa wex wi equtr equcomi jctild 19.8a syl6 wal ax13 ax6e eximii 19.35i
 wn pm2.61i ) CADZABDZACDZCBDZEZCFZGTUAUDUETUAUCUBCABHCAIJZUDCKLTRUAUACMUECA
 BNUAUDCTUAUDGCCAOUFPQLS $.
 $( (New usage is discouraged.) $) 
 equvel $p |- ( A. z ( z = x <-> z = y ) -> x = y ) $=
 ( weq wb wal wex albi wi ax6e biimpr ax7 syli com12 eximii 19.35i spsd a1dd
 sps wn wa nfeqf 19.9d ex bija sylc ) CADZCBDZEZCFUGCFZUHCFZEABDZCGZULUGUHCH
 UIULCUHUIULICCBJUIUHULUHUIUGULUGUHKCABLZMNOPUJUKUMULIZUJUKULUMUGUKULICUGUHU
 LCUNQSRUJTZUKTZUOULUPUQUACABCUBUCUDUEUF $.
 $( (New usage is discouraged.) $) 
 equs5a $p |- ( E. x ( x = y /\ A. y ph ) -> A. x ( x = y -> ph ) ) $=
 ( weq wal wa wi nfa1 ax12 imp exlimi ) BCDZACEZFLAGZBEZBNBHLMOABCIJK $.
 $( (New usage is discouraged.) $) 
 equs5e $p |- ( E. x ( x = y /\ ph ) -> A. x ( x = y -> E. y ph ) ) $=
 ( weq wa wex wi wal nfa1 ax12 hbe1 19.23bi impel exlimi ) BCDZAEOACFZGZBHZB
 QBIOPCHZRAPBCJASCACKLMN $.
 ${
 equs45f.1 $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 equs45f $p |- ( E. x ( x = y /\ ph ) <-> A. x ( x = y -> ph ) ) $=
 ( weq wa wex wi wal nf5ri anim2i eximi equs5a syl equs4 impbii ) BCEZAFZB
 GZQAHBIZSQACIZFZBGTRUBBAUAQACDJKLABCMNABCOP $.
 $}
 $( (New usage is discouraged.) $) 
 equs5 $p |- ( -. A. x x = y ->
 ( E. x ( x = y /\ ph ) <-> A. x ( x = y -> ph ) ) ) $=
 ( weq wal wn wa wex wi nfna1 nfa1 axc15 impd exlimd equs4 impbid1 ) BCDZBEF
 ZQAGZBHQAIZBEZRSUABQBJTBKRQAUAABCLMNABCOP $.
 ${
 $d w z x $. $d w y $.
 $( (New usage is discouraged.) $) 
 dveel1 $p |- ( -. A. x x = y -> ( y e. z -> A. x y e. z ) ) $=
 ( vw wel elequ1 dvelimv ) DCEBCEABDDBCFG $.
 $( (New usage is discouraged.) $) 
 dveel2 $p |- ( -. A. x x = y -> ( z e. y -> A. x z e. y ) ) $=
 ( vw wel elequ2 dvelimv ) CDECBEABDDBCFG $.
 $}
 ${
 $d w y $. $d w z $. $d w x $.
 $( (New usage is discouraged.) $) 
 axc14 $p |- ( -. A. z z = x -> ( -. A. z z = y ->
 ( x e. y -> A. z x e. y ) ) ) $=
 ( vw weq wal wn wel hbn1 dveel2 hbim1 elequ1 imbi2d dvelim nfa1 nfn 19.21
 wi imbitrdi pm2.86d ) CAECFGZCBEZCFZGZABHZUECFZUAUDUERZUGCFUDUFRUDDBHZRUG
 CADUDUHCUBCICBDJKDAEUHUEUDDABLMNUDUECUCCUBCOPQST $.
 $}
 ${
 sb6x.1 $e |- F/ x ph $.
 $( (New usage is discouraged.) $) 
 sb6x $p |- ( [ y / x ] ph <-> A. x ( x = y -> ph ) ) $=
 ( wsb weq wi wal sbf biidd equsal bitr4i ) ABCEABCFZAGBHABCDIAABCDMAJKL
 $.
 $}
 $( (New usage is discouraged.) $) 
 sbequ5 $p |- ( [ w / z ] A. x x = y <-> A. x x = y ) $=
 ( weq wal nfae sbf ) ABEAFCDABCGH $.
 $( (New usage is discouraged.) $) 
 sbequ6 $p |- ( [ w / z ] -. A. x x = y <-> -. A. x x = y ) $=
 ( weq wal wn nfnae sbf ) ABEAFGCDABCHI $.
 ${
 sb5rf.1 $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 sb5rf $p |- ( ph <-> E. y ( y = x /\ [ y / x ] ph ) ) $=
 ( weq wsb wa wex sbequ12r equsex bicomi ) CBEABCFZGCHALACBDACBIJK $.
 $( (New usage is discouraged.) $) 
 sb6rf $p |- ( ph <-> A. y ( y = x -> [ y / x ] ph ) ) $=
 ( weq wsb wi wal sbequ12r equsal bicomi ) CBEABCFZGCHALACBDACBIJK $.
 $}
 ${
 $d x y $.
 $( (New usage is discouraged.) $) 
 ax12vALT $p |- ( x = y -> ( ph -> A. x ( x = y -> ph ) ) ) $=
 ( weq wal wi ax-1 axc16 syl5 a1d axc15 pm2.61i ) BCDZBEZMAMAFZBEZFZFNQMAO
 NPAMGOBCHIJABCKL $.
 $}
 $( (New usage is discouraged.) $) 
 2ax6elem $p |- ( -. A. w w = z -> E. z E. w ( z = x /\ w = y ) ) $=
 ( weq wal wn wex ax6e nfnae nfan nfeqf pm3.21 spimed eximd mpi nfae equvini
 wa ex equtrr anim1d aleximi syl5 pm2.61d2 ) DCEDFGZDAEZDFZCAEZDBEZSZDHZCHZU
 FUHGZUMUFUNSZUICHUMCAIUOUIULCUFUNCDCCJDACJKUIUKUODBCADLUJUIMNOPTUHCBEZCHUMC
 BIUHUPULCDACQUPCDEZUJSZDHUHULCBDRUGURUKDUGUQUIUJDACUAUBUCUDOPUE $.
 ${
 $d w z $.
 $( (New usage is discouraged.) $) 
 2ax6e $p |- E. z E. w ( z = x /\ w = y ) $=
 ( weq wal wa wex aeveq jca 19.8ad 2ax6elem pm2.61i ) DCEDFZCAEZDBEZGZDHZC
 HNRCNQDNOPDCCAIDCDBIJKKABCDLM $.
 $}
 ${
 $d w z $.
 2sb5rf.1 $e |- F/ z ph $.
 2sb5rf.2 $e |- F/ w ph $.
 $( (New usage is discouraged.) $) 
 2sb5rf $p |- ( ph <->
 E. z E. w ( ( z = x /\ w = y ) /\ [ z / x ] [ w / y ] ph ) ) $=
 ( weq wa wex 19.41 exbii 2ax6e biantrur 3bitr4ri sbequ12r sylan9bb 2exbii
 wsb pm5.32i bitr4i ) ADBHZECHZIZAIZEJZDJZUDACESZBDSZIZEJDJUDEJZAIZDJUKDJZ
 AIUGAUKADFKUFULDUDAEGKLUMABCDEMNOUJUEDEUDUIAUBUIUHUCAUHDBPAECPQTRUA $.
 $( (New usage is discouraged.) $) 
 2sb6rf $p |- ( ph <->
 A. z A. w ( ( z = x /\ w = y ) -> [ z / x ] [ w / y ] ph ) ) $=
 ( weq wa wi wal wsb wex 19.23 albii 2ax6e a1bi 3bitr4ri sbequ12r sylan9bb
 pm5.74i 2albii bitr4i ) ADBHZECHZIZAJZEKZDKZUFACELZBDLZJZEKDKUFEMZAJZDKUM
 DMZAJUIAUMADFNUHUNDUFAEGNOUOABCDEPQRULUGDEUFUKAUDUKUJUEAUJDBSAECSTUAUBUC
 $.
 $}
 ${
 $d x y ph $.
 $( (New usage is discouraged.) $) 
 sbel2x $p |- ( ph <-> E. x E. y ( ( x = z /\ y = w ) /\
 [ y / w ] [ x / z ] ph ) ) $=
 ( weq wa wsb wex nfv 2sb5rf ancom anbi1i 2exbii excom 3bitri ) ACEFZBDFZG
 ZADBHECHZGZBICIRQGZTGZBICIUCCIBIAEDCBACJABJKUAUCCBSUBTQRLMNUCCBOP $.
 $}
 ${
 $d y x $. $d y t $. $d y ph $.
 $( (New usage is discouraged.) $) 
 sb4b $p |- ( -. A. x x = t -> ( [ t / x ] ph
 <-> A. x ( x = t -> ph ) ) ) $=
 ( vy weq wal wn wi wa nfna1 nfeqf2 nfan1 wb equequ2 imbi1d albid pm5.74da
 wsb adantl albidv dfsb wex ax6ev a1bi 19.23v bitr4i 3bitr4g ) BCEZBFGZDCE
 ZBDEZAHZBFZHZDFUJUHAHZBFZHZDFZABCRUPUIUNUQDUIUJUMUPUIUJIULUOBUIUJBUHBJBCD
 KLUJULUOMUIUJUKUHADCBNOSPQTABDCUAUPUJDUBZUPHURUSUPDCUCUDUJUPDUEUFUG $.
 $}
 $( (New usage is discouraged.) $) 
 sb3b $p |- ( -. A. x x = y -> ( [ y / x ] ph <-> E. x ( x = y /\ ph ) ) ) $=
 ( weq wal wn wsb wi wa wex sb4b equs5 bitr4d ) BCDZBEFABCGNAHBENAIBJABCKABC
 LM $.
 $( (New usage is discouraged.) $) 
 sb3 $p |- ( -. A. x x = y -> ( E. x ( x = y /\ ph ) -> [ y / x ] ph ) ) $=
 ( weq wal wn wsb wa wex sb3b biimprd ) BCDZBEFABCGLAHBIABCJK $.
 $( (New usage is discouraged.) $) 
 sb1 $p |- ( [ y / x ] ph -> E. x ( x = y /\ ph ) ) $=
 ( weq wal wsb wa wex wi spsbe pm3.2 aleximi syl5 wn sb3b biimpd pm2.61i ) B
 CDZBEZABCFZRAGZBHZITABHSUBABCJRAUABRAKLMSNTUBABCOPQ $.
 $( (New usage is discouraged.) $) 
 sb2 $p |- ( A. x ( x = y -> ph ) -> [ y / x ] ph ) $=
 ( weq wal wi wsb pm2.27 al2imi stdpc4 syl6 wn sb4b biimprd pm2.61i ) BCDZBE
 ZPAFZBEZABCGZFQSABETPRABPAHIABCJKQLTSABCMNO $.
 $( (New usage is discouraged.) $) 
 sb4a $p |- ( [ t / x ] A. t ph -> A. x ( x = t -> ph ) ) $=
 ( weq wal wsb wi sbequ2 sps axc11r ala1 syl6 syld wn sb4b sp alimi biimtrdi
 imim2i pm2.61i ) BCDZBEZACEZBCFZUAAGZBEZGUBUDUCUFUAUDUCGBUCBCHIUBUCABEUFACB
 JAUABKLMUBNUDUAUCGZBEUFUCBCOUGUEBUCAUAACPSQRT $.
 $( (New usage is discouraged.) $) 
 dfsb1 $p |- ( [ y / x ] ph <->
 ( ( x = y -> ph ) /\ E. x ( x = y /\ ph ) ) ) $=
 ( wsb weq wi wa wex sbequ2 com12 sb1 jca wal sbequ1 embantd sps adantrd sb3
 id wn adantld pm2.61i impbii ) ABCDZBCEZAFZUEAGBHZGZUDUFUGUEUDAABCIJABCKLUE
 BMZUHUDFUIUFUDUGUEUFUDFBUEUEAUDUESABCNOPQUITUGUDUFABCRUAUBUC $.
 $( (New usage is discouraged.) $) 
 hbsb2 $p |- ( -. A. x x = y -> ( [ y / x ] ph -> A. x [ y / x ] ph ) ) $=
 ( weq wal wn wsb wi sb4b sb2 axc4i biimtrdi ) BCDZBEFABCGZMAHZBENBEABCIONBA
 BCJKL $.
 $( (New usage is discouraged.) $) 
 nfsb2 $p |- ( -. A. x x = y -> F/ x [ y / x ] ph ) $=
 ( weq wal wn wsb nfna1 hbsb2 nf5d ) BCDZBEFABCGBKBHABCIJ $.
 $( (New usage is discouraged.) $) 
 hbsb2a $p |- ( [ y / x ] A. y ph -> A. x [ y / x ] ph ) $=
 ( wal wsb weq wi sb4a sb2 axc4i syl ) ACDBCEBCFAGZBDABCEZBDABCHLMBABCIJK $.
 $( (New usage is discouraged.) $) 
 sb4e $p |- ( [ y / x ] ph -> A. x ( x = y -> E. y ph ) ) $=
 ( wsb weq wa wex wi wal sb1 equs5e syl ) ABCDBCEZAFBGMACGHBIABCJABCKL $.
 $( (New usage is discouraged.) $) 
 hbsb2e $p |- ( [ y / x ] ph -> A. x [ y / x ] E. y ph ) $=
 ( wsb weq wex wi wal sb4e sb2 axc4i syl ) ABCDBCEACFZGZBHMBCDZBHABCINOBMBCJ
 KL $.
 ${
 hbsb3.1 $e |- ( ph -> A. y ph ) $.
 $( (New usage is discouraged.) $) 
 hbsb3 $p |- ( [ y / x ] ph -> A. x [ y / x ] ph ) $=
 ( wsb wal sbimi hbsb2a syl ) ABCEZACFZBCEJBFAKBCDGABCHI $.
 $}
 ${
 nfs1.1 $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 nfs1 $p |- F/ x [ y / x ] ph $=
 ( wsb nf5ri hbsb3 nf5i ) ABCEBABCACDFGH $.
 $}
 ${
 $d x y z $. $d z ph $.
 $( (New usage is discouraged.) $) 
 axc16ALT $p |- ( A. x x = y -> ( ph -> A. x ph ) ) $=
 ( vz wsb sbequ12 ax-5 hbsb3 axc16i ) AABDEBCDABDFABDADGHI $.
 $}
 ${
 $d x y $.
 $( (New usage is discouraged.) $) 
 axc16gALT $p |- ( A. x x = y -> ( ph -> A. z ph ) ) $=
 ( weq wal aev axc16ALT biidd dral1 biimprd sylsyld ) BCEBFDBEDFZAABFZADFZ
 BCDBDGABCHMONAADBMAIJKL $.
 $}
 $( (New usage is discouraged.) $) 
 equsb1 $p |- [ y / x ] x = y $=
 ( weq wi wsb sb2 id mpg ) ABCZIDIABEAIABFIGH $.
 $( (New usage is discouraged.) $) 
 equsb2 $p |- [ y / x ] y = x $=
 ( weq wi wsb sb2 equcomi mpg ) ABCBACZDIABEAIABFABGH $.
 $( (New usage is discouraged.) $) 
 dfsb2 $p |- ( [ y / x ] ph <->
 ( ( x = y /\ ph ) \/ A. x ( x = y -> ph ) ) ) $=
 ( wsb weq wa wi wal wo sp sbequ2 sps orc syl6an wn sb4b olc biimtrdi sbequ1
 pm2.61i imp sb2 jaoi impbii ) ABCDZBCEZAFZUFAGBHZIZUFBHZUEUIGUJUFUEAUIUFBJU
 FUEAGBABCKLUGUHMNUJOUEUHUIABCPUHUGQRTUGUEUHUFAUEABCSUAABCUBUCUD $.
 $( (New usage is discouraged.) $) 
 dfsb3 $p |- ( [ y / x ] ph <->
 ( ( x = y -> -. ph ) -> A. x ( x = y -> ph ) ) ) $=
 ( weq wa wi wal wo wn wsb df-or dfsb2 imnan imbi1i 3bitr4i ) BCDZAEZPAFBGZH
 QIZRFABCJPAIFZRFQRKABCLTSRPAMNO $.
 $( (New usage is discouraged.) $) 
 drsb1 $p |- ( A. x x = y -> ( [ z / x ] ph <-> [ z / y ] ph ) ) $=
 ( weq wal wi wa wex wsb wb equequ1 sps imbi1d anbi1d drex1 anbi12d 3bitr4g
 dfsb1 ) BCEZBFZBDEZAGZUBAHZBIZHCDEZAGZUFAHZCIZHABDJACDJUAUCUGUEUIUAUBUFATUB
 UFKBBCDLMZNUDUHBCUAUBUFAUJOPQABDSACDSR $.
 ${
 $d v y $.
 $( (New usage is discouraged.) $) 
 sb2ae $p |-
 ( A. x x = y -> ( [ u / x ] [ v / y ] ph <-> [ v / y ] ph ) ) $=
 ( weq wal wsb drsb1 nfs1v sbf bitrdi ) BCFBGACDHZBEHMCEHMMBCEIMCEACDJKL
 $.
 $}
 ${
 sb6f.1 $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 sb6f $p |- ( [ y / x ] ph <-> A. x ( x = y -> ph ) ) $=
 ( wsb weq wi wal nf5ri sbimi sb4a syl sb2 impbii ) ABCEZBCFAGBHZOACHZBCEP
 AQBCACDIJABCKLABCMN $.
 $( (New usage is discouraged.) $) 
 sb5f $p |- ( [ y / x ] ph <-> E. x ( x = y /\ ph ) ) $=
 ( wsb weq wi wal wa wex sb6f equs45f bitr4i ) ABCEBCFZAGBHNAIBJABCDKABCDL
 M $.
 $}
 $( (New usage is discouraged.) $) 
 nfsb4t $p |- ( A. x F/ z ph ->
 ( -. A. z z = y -> F/ z [ y / x ] ph ) ) $=
 ( wnf wal weq wn wsb wi wa sbequ12 sps drnf2 biimpd spsd impcom nfnae nfan
 wb a1d nfnf1 nfal nfa1 sp adantr nfsb2 adantl a1i dvelimdf pm2.61dan ) ADEZ
 BFZBCGZBFZDCGDFHZABCIZDEZJUMUOKURUPUOUMURUOULURBUOULURAUQBCDUNAUQTZBABCLZMN
 OPQUAUMUOHZKZAUQDCBUMVADULDBADUBUCBCDRSUMVABULBUDBCBRSUMULVAULBUEUFVAUQBEUM
 ABCUGUHUNUSJVBUTUIUJUK $.
 ${
 nfsb4.1 $e |- F/ z ph $.
 $( (New usage is discouraged.) $) 
 nfsb4 $p |- ( -. A. z z = y -> F/ z [ y / x ] ph ) $=
 ( wnf weq wal wn wsb wi nfsb4t mpg ) ADFDCGDHIABCJDFKBABCDLEM $.
 $}
 $( (New usage is discouraged.) $) 
 sbequ8 $p |- ( [ y / x ] ph <-> [ y / x ] ( x = y -> ph ) ) $=
 ( wsb weq wi equsb1 a1bi sbim bitr4i ) ABCDZBCEZBCDZKFLAFBCDMKBCGHLABCIJ $.
 ${
 sbie.1 $e |- F/ x ps $.
 sbie.2 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 sbie $p |- ( [ y / x ] ph <-> ps ) $=
 ( wb wsb weq equsb1 sbimi ax-mp sbf sblbis mpbi ) ABGZCDHZACDHBGCDIZCDHQC
 DJRPCDFKLBBACDBCDEMNO $.
 $}
 ${
 sbied.1 $e |- F/ x ph $.
 sbied.2 $e |- ( ph -> F/ x ch ) $.
 sbied.3 $e |- ( ph -> ( x = y -> ( ps <-> ch ) ) ) $.
 $( (New usage is discouraged.) $) 
 sbied $p |- ( ph -> ( [ y / x ] ps <-> ch ) ) $=
 ( wsb wi sbrim nfim1 weq wb com12 pm5.74d sbie bitr3i pm5.74ri ) ABDEIZCA
 TJABJZDEIACJZABDEFKUAUBDEACDFGLDEMZABCAUCBCNHOPQRS $.
 $}
 ${
 $d x ph $. $d x ch $.
 sbiedv.1 $e |- ( ( ph /\ x = y ) -> ( ps <-> ch ) ) $.
 $( (New usage is discouraged.) $) 
 sbiedv $p |- ( ph -> ( [ y / x ] ps <-> ch ) ) $=
 ( nfv nfvd weq wb ex sbied ) ABCDEADGACDHADEIBCJFKL $.
 $}
 ${
 $d x y ps $. $d t y $.
 2sbiev.1 $e |- ( ( x = t /\ y = u ) -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 2sbiev $p |- ( [ t / x ] [ u / y ] ph <-> ps ) $=
 ( wsb nfv weq sbiedv sbie ) ADEHBCFBCICFJABDEGKL $.
 $}
 $( (New usage is discouraged.) $) 
 sbcom3 $p |- ( [ z / y ] [ y / x ] ph <-> [ z / y ] [ z / x ] ph ) $=
 ( weq wal wsb wb nfa1 drsb2 sbbid wn sb4b sbequ pm5.74i albii bitrdi bitr4d
 wi pm2.61i ) CDEZCFZABCGZCDGZABDGZCDGZHUBUCUECDUACIACDBJKUBLZUDUAUESZCFZUFU
 GUDUAUCSZCFUIUCCDMUJUHCUAUCUEACDBNOPQUECDMRT $.
 $( (New usage is discouraged.) $) 
 sbco $p |- ( [ y / x ] [ x / y ] ph <-> [ y / x ] ph ) $=
 ( wsb sbcom3 sbid sbbii bitri ) ACBDBCDACCDZBCDABCDACBCEIABCACFGH $.
 ${
 sbid2.1 $e |- F/ x ph $.
 $( (New usage is discouraged.) $) 
 sbid2 $p |- ( [ y / x ] [ x / y ] ph <-> ph ) $=
 ( wsb sbco sbf bitri ) ACBEBCEABCEAABCFABCDGH $.
 $}
 ${
 $d x ph $.
 $( (New usage is discouraged.) $) 
 sbid2v $p |- ( [ y / x ] [ x / y ] ph <-> ph ) $=
 ( nfv sbid2 ) ABCABDE $.
 $}
 $( (New usage is discouraged.) $) 
 sbidm $p |- ( [ y / x ] [ y / x ] ph <-> [ y / x ] ph ) $=
 ( wsb sbcom3 sbid sbbii bitr3i ) ABCDZBCDABBDZBCDIABBCEJABCABFGH $.
 ${
 sbco2.1 $e |- F/ z ph $.
 $( (New usage is discouraged.) $) 
 sbco2 $p |- ( [ y / z ] [ z / x ] ph <-> [ y / x ] ph ) $=
 ( weq wal wsb wb sbequ12 sbequ bitr3d sps wn nfnae nfsb4 wi sbied pm2.61i
 a1i ) DCFZDGZABDHZDCHZABCHZIZUAUFDUAUCUDUEUCDCJADCBKZLMUBNZUCUEDCDCDOABCD
 EPUAUCUEIQUHUGTRS $.
 $}
 ${
 sbco2d.1 $e |- F/ x ph $.
 sbco2d.2 $e |- F/ z ph $.
 sbco2d.3 $e |- ( ph -> F/ z ps ) $.
 $( (New usage is discouraged.) $) 
 sbco2d $p |- ( ph -> ( [ y / z ] [ z / x ] ps <-> [ y / x ] ps ) ) $=
 ( wsb wi nfim1 sbco2 sbrim sbbii bitri 3bitr3i pm5.74ri ) ABCEIZEDIZBCDIZ
 ABJZCEIZEDIZUACDIASJZATJUACDEABEGHKLUCARJZEDIUDUBUEEDABCEFMNAREDGMOABCDFM
 PQ $.
 $}
 $( (New usage is discouraged.) $) 
 sbco3 $p |- ( [ z / y ] [ y / x ] ph <-> [ z / x ] [ x / y ] ph ) $=
 ( weq wal wsb wb drsb1 nfae sbequ12a sps sbbid bitr3d wn nfnae nfsb2 sbco2d
 sbco sbbii bitr3di pm2.61i ) BCEZBFZABCGZCDGZACBGZBDGZHUDUEBDGUFUHUEBCDIUDU
 EUGBDBCBJUCUEUGHBABCKLMNUDOZUECBGZBDGUFUHUIUECDBBCCPBCBPABCQRUJUGBDACBSTUAU
 B $.
 $( (New usage is discouraged.) $) 
 sbcom $p |- ( [ y / z ] [ y / x ] ph <-> [ y / x ] [ y / z ] ph ) $=
 ( wsb sbco3 sbcom3 3bitr3i ) ABDEDCEADBEBCEABCEDCEADCEBCEABDCFABDCGADBCGH
 $.
 ${
 sbtrt.nf $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 sbtrt $p |- ( A. y [ y / x ] ph -> ph ) $=
 ( wsb wal stdpc4 sbid2 sylib ) ABCEZCFJCBEAJCBGACBDHI $.
 $}
 ${
 sbtr.nf $e |- F/ y ph $.
 sbtr.1 $e |- [ y / x ] ph $.
 $( (New usage is discouraged.) $) 
 sbtr $p |- ph $=
 ( wsb sbtrt mpg ) ABCFACABCDGEH $.
 $}
 ${
 sb8.1 $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 sb8 $p |- ( A. x ph <-> A. y [ y / x ] ph ) $=
 ( wsb nfs1 sbequ12 cbval ) AABCEBCDABCDFABCGH $.
 $( (New usage is discouraged.) $) 
 sb8e $p |- ( E. x ph <-> E. y [ y / x ] ph ) $=
 ( wsb nfs1 sbequ12 cbvex ) AABCEBCDABCDFABCGH $.
 $}
 $( (New usage is discouraged.) $) 
 sb9 $p |- ( A. x [ x / y ] ph <-> A. y [ y / x ] ph ) $=
 ( weq wal wsb wb sbequ12a equcoms sps dral1 wn nfnae wnf nfsb2 naecoms cbv2
 wi a1i pm2.61i ) BCDZBEZACBFZBEABCFZCEGUCUDBCUAUCUDGZBUECBACBHIZJKUBLZUCUDB
 CBCBMBCCMUCCNCBACBOPABCOUAUERUGUFSQT $.
 $( (New usage is discouraged.) $) 
 sb9i $p |- ( A. x [ x / y ] ph -> A. y [ y / x ] ph ) $=
 ( wsb wal sb9 biimpi ) ACBDBEABCDCEABCFG $.
 ${
 $d y ph $.
 $( (New usage is discouraged.) $) 
 sbhb $p |- ( ( ph -> A. x ph ) <-> A. y ( ph -> [ y / x ] ph ) ) $=
 ( wal wi wsb nfv sb8 imbi2i 19.21v bitr4i ) AABDZEAABCFZCDZEAMECDLNAABCAC
 GHIAMCJK $.
 $}
 ${
 $d y z $.
 nfsbd.1 $e |- F/ x ph $.
 nfsbd.2 $e |- ( ph -> F/ z ps ) $.
 $( (New usage is discouraged.) $) 
 nfsbd $p |- ( ph -> F/ z [ y / x ] ps ) $=
 ( weq wal wsb wnf wn wi alrimi nfsb4t syl axc16nf pm2.61d2 ) AEDHEIZBCDJZ
 EKZABEKZCISLUAMAUBCFGNBCDEOPTEDEQR $.
 $}
 ${
 $d y z $.
 nfsb.1 $e |- F/ z ph $.
 $( (New usage is discouraged.) $) 
 nfsb $p |- F/ z [ y / x ] ph $=
 ( wsb wnf wtru nftru a1i nfsbd mptru ) ABCFDGHABCDBIADGHEJKL $.
 $}
 ${
 $d y z $.
 hbsb.1 $e |- ( ph -> A. z ph ) $.
 $( (New usage is discouraged.) $) 
 hbsb $p |- ( [ y / x ] ph -> A. z [ y / x ] ph ) $=
 ( wsb nf5i nfsb nf5ri ) ABCFDABCDADEGHI $.
 $}
 ${
 $d y z $.
 sb7f.1 $e |- F/ z ph $.
 $( (New usage is discouraged.) $) 
 sb7f $p |- ( [ y / x ] ph <->
 E. z ( z = y /\ E. x ( x = z /\ ph ) ) ) $=
 ( wsb weq wa wex sb5f sbbii sbco2 sb5 3bitr3i ) ABDFZDCFBDGAHBIZDCFABCFDC
 GPHDIOPDCABDEJKABCDELPDCMN $.
 $}
 ${
 $d y z $.
 sb7h.1 $e |- ( ph -> A. z ph ) $.
 $( (New usage is discouraged.) $) 
 sb7h $p |- ( [ y / x ] ph <->
 E. z ( z = y /\ E. x ( x = z /\ ph ) ) ) $=
 ( nf5i sb7f ) ABCDADEFG $.
 $}
 ${
 $d x y $.
 sb10f.1 $e |- F/ x ph $.
 $( (New usage is discouraged.) $) 
 sb10f $p |- ( [ y / z ] ph <-> E. x ( x = y /\ [ x / z ] ph ) ) $=
 ( weq wsb wa wex nfsb sbequ equsexv bicomi ) BCFADBGZHBIADCGZNOBCADCBEJAB
 CDKLM $.
 $}
 ${
 $d x y $.
 $( (New usage is discouraged.) $) 
 sbal1 $p |- ( -. A. x x = z ->
 ( [ z / y ] A. x ph <-> A. x [ z / y ] ph ) ) $=
 ( weq wal wn wsb wb wa wi sb4b nfnae wnf nfeqf2 19.21t bicomd sbequ12 sps
 albid syl sylan9bbr alcom bitrdi adantl bitr4d ex dral2 bitr3d pm2.61d2 )
 BDEBFGZCDEZCFZABFZCDHZACDHZBFZIZUKUMGZURUKUSJUOULAKZBFZCFZUQUSUOULUNKZCFU
 KVBUNCDLUKVCVACBDCMUKULBNZVCVAIBDCOVDVAVCULABPQUATUBUSUQVBIUKUSUQUTCFZBFV
 BUSUPVEBCDBMACDLTUTBCUCUDUEUFUGUMUNUOUQULUNUOICUNCDRSAUPCDBULAUPICACDRSUH
 UIUJ $.
 $}
 ${
 $d z x $.
 $( (New usage is discouraged.) $) 
 sbal2 $p |- ( -. A. x x = y ->
 ( [ z / y ] A. x ph <-> A. x [ z / y ] ph ) ) $=
 ( weq wal wn wsb wb sbequ12 dral2 bitr3d adantl wa sb4b nfnae albid alcom
 sps wi bitrdi wnf nfeqf1 19.21t syl sylan9bbr bitr4d pm2.61dan ) BCEBFGZC
 DEZCFZABFZCDHZACDHZBFZIZUKUPUIUKULUMUOUJULUMICULCDJSAUNCDBUJAUNICACDJSKLM
 UIUKGZNUMUJULTZCFZUOUQUMUSIUIULCDOMUQUOUJATZBFZCFZUIUSUQUOUTCFZBFVBUQUNVC
 BCDBPACDOQUTBCRUAUIVAURCBCCPUIUJBUBVAURIBCDUCUJABUDUEQUFUGUH $.
 $}
 ${
 $d z w ph $.
 $( (New usage is discouraged.) $) 
 2sb8e $p |- ( E. x E. y ph <->
 E. z E. w [ z / x ] [ w / y ] ph ) $=
 ( wex wsb nfv sb8e exbii excom bitri nfsb 3bitri ) ACFZBFZACEGZBFZEFZQBDG
 ZDFZEFTEFDFPQEFZBFSOUBBACEAEHIJQBEKLRUAEQBDACEDADHMIJTEDKN $.
 $}
 ${
 $d x y $. $d y ph $.
 dfmoeu $p |- ( ( E. x ph -> E. y A. x ( ph <-> x = y ) ) <->
 E. y A. x ( ph -> x = y ) ) $=
 ( wex weq wb wal wi wn alnex pm2.21 alimi sylbir 19.8ad biimp eximi nfia1
 ja wa com12 id ax12v embantd ancld albiim imbitrrdi exlimi eximdv impbii
 spsd ) ABDZABCEZFZBGZCDZHAULHZBGZCDZUKUOURUKIZUQCUSAIZBGUQABJUTUPBAULKLMN
 UNUQCUMUPBAULOLPRUKURUOUKUQUNCAUQUNHBUPUMBQAUQUQULAHBGZSUNAUQVAAUPVABAAUL
 VAAUAULAVAABCUBTUCUJUDAULBUEUFUGUHTUI $.
 dfeumo $p |- ( ( E. x ph /\ E. y A. x ( ph -> x = y ) ) <->
 E. y A. x ( ph <-> x = y ) ) $=
 ( weq wb wal wex wa ax6ev biimpr aleximi mpi exlimiv pm4.71ri abai dfmoeu
 wi anbi2i 3bitrri ) ABCDZEZBFZCGZABGZUCHUDUDUCQZHUDATQBFCGZHUCUDUBUDCUBTB
 GUDBCIUATABATJKLMNUDUCOUEUFUDABCPRS $.
 $}
 $c E* $.
 wmo $a wff E* x ph $.
 ${
 $d x y z $. $d ph y z $.
 mojust $p |- ( E. y A. x ( ph -> x = y ) <-> E. z A. x ( ph -> x = z ) ) $=
 ( weq wi wal equequ2 imbi2d albidv cbvexvw ) ABCEZFZBGABDEZFZBGCDCDEZMOBP
 LNACDBHIJK $.
 $}
 ${
 $d x y z $. $d ph y z $.
 mojust.1 $e |- ( E. y A. x ( ph -> x = y ) <->
 E. z A. x ( ph -> x = z ) ) $.
 df-mo $a |- ( E* x ph <-> E. y A. x ( ph -> x = y ) ) $.
 $}
 ${
 $d x y z $. $d ph y z $.
 dfmo $p |- ( E* x ph <-> E. y A. x ( ph -> x = y ) ) $=
 ( vz mojust df-mo ) ABCDABCDEF $.
 $}
 ${
 $d x y $. $d ph y $.
 nexmo $p |- ( -. E. x ph -> E* x ph ) $=
 ( vy wn wal weq wi wex wmo pm2.21 alimi alrimiv 19.2d bicomi dfmo 3imtr4i
 alnex ) ADZBEZABCFZGZBEZCHABHDZABISUBCSUBCRUABATJKLMSUCABQNABCOP $.
 $}
 exmo $p |- ( E. x ph \/ E* x ph ) $=
 ( wex wmo nexmo orri ) ABCABDABEF $.
 moabs $p |- ( E* x ph <-> ( E. x ph -> E* x ph ) ) $=
 ( wmo wex wi ax-1 nexmo id ja impbii ) ABCZABDZKEKLFLKKABGKHIJ $.
 ${
 $d x y $. $d y ph $. $d y ps $.
 moim $p |- ( A. x ( ph -> ps ) -> ( E* x ps -> E* x ph ) ) $=
 ( vy wi wal weq wex wmo imim1 al2imi eximdv dfmo 3imtr4g ) ABEZCFZBCDGZEZ
 CFZDHAQEZCFZDHBCIACIPSUADORTCABQJKLBCDMACDMN $.
 $}
 ${
 $d x y $. $d y ph $. $d y ps $.
 moimi.1 $e |- ( ph -> ps ) $.
 moimi $p |- ( E* x ps -> E* x ph ) $=
 ( wi wmo moim mpg ) ABEBCFACFECABCGDH $.
 $}
 ${
 $d x ph $.
 moimdv.1 $e |- ( ph -> ( ps -> ch ) ) $.
 moimdv $p |- ( ph -> ( E* x ch -> E* x ps ) ) $=
 ( wi wal wmo alrimiv moim syl ) ABCFZDGCDHBDHFALDEIBCDJK $.
 $}
 mobi $p |- ( A. x ( ph <-> ps ) -> ( E* x ph <-> E* x ps ) ) $=
 ( wb wal wi wa wmo albiim moim impbid21d imp sylbi ) ABDCEABFCEZBAFCEZGACHZ
 BCHZDZABCINORNOPQBACJABCJKLM $.
 ${
 mobii.1 $e |- ( ps <-> ch ) $.
 mobii $p |- ( E* x ps <-> E* x ch ) $=
 ( wb wmo mobi mpg ) ABEACFBCFECABCGDH $.
 $}
 ${
 $d x ph $.
 mobidv.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 mobidv $p |- ( ph -> ( E* x ps <-> E* x ch ) ) $=
 ( wb wal wmo alrimiv mobi syl ) ABCFZDGBDHCDHFALDEIBCDJK $.
 $}
 ${
 mobid.1 $e |- F/ x ph $.
 mobid.2 $e |- ( ph -> ( ps <-> ch ) ) $.
 mobid $p |- ( ph -> ( E* x ps <-> E* x ch ) ) $=
 ( wb wal wmo alrimi mobi syl ) ABCGZDHBDICDIGAMDEFJBCDKL $.
 $}
 moa1 $p |- ( E* x ( ph -> ps ) -> E* x ps ) $=
 ( wi ax-1 moimi ) BABDCBAEF $.
 moan $p |- ( E* x ph -> E* x ( ps /\ ph ) ) $=
 ( wa simpr moimi ) BADACBAEF $.
 ${
 moani.1 $e |- E* x ph $.
 moani $p |- E* x ( ps /\ ph ) $=
 ( wmo wa moan ax-mp ) ACEBAFCEDABCGH $.
 $}
 moor $p |- ( E* x ( ph \/ ps ) -> E* x ph ) $=
 ( wo orc moimi ) AABDCABEF $.
 mooran1 $p |- ( ( E* x ph \/ E* x ps ) -> E* x ( ph /\ ps ) ) $=
 ( wmo wa simpl moimi moan jaoi ) ACDABEZCDBCDJACABFGBACHI $.
 mooran2 $p |- ( E* x ( ph \/ ps ) -> ( E* x ph /\ E* x ps ) ) $=
 ( wo wmo moor olc moimi jca ) ABDZCEACEBCEABCFBJCBAGHI $.
 ${
 $d x y $. $d ph y $.
 nfmo1 $p |- F/ x E* x ph $=
 ( vy wmo weq wi wal wex dfmo nfexa2 nfxfr ) ABDABCEFZBGCHBABCILBCJK $.
 $}
 ${
 $d x z $. $d y z $. $d z ph $. $d z ps $.
 nfmod2.1 $e |- F/ y ph $.
 nfmod2.2 $e |- ( ( ph /\ -. A. x x = y ) -> F/ x ps ) $.
 $( (New usage is discouraged.) $) 
 nfmod2 $p |- ( ph -> F/ x E* y ps ) $=
 ( vz wmo weq wi wal wex dfmo nfv wn wa wnf nfeqf1 adantl nfimd nfald2
 nfexd nfxfrd ) BDHBDGIZJZDKZGLACBDGMAUFCGAGNAUECDEACDICKOZPBUDCFUGUDCQACD
 GRSTUAUBUC $.
 $}
 ${
 $d x y z $. $d ph z $. $d ps z $.
 nfmodv.1 $e |- F/ y ph $.
 nfmodv.2 $e |- ( ph -> F/ x ps ) $.
 nfmodv $p |- ( ph -> F/ x E* y ps ) $=
 ( vz wmo weq wi wal wex dfmo nfv nfvd nfimd nfald nfexd nfxfrd ) BDHBDGIZ
 JZDKZGLACBDGMAUBCGAGNAUACDEABTCFATCOPQRS $.
 $}
 ${
 $d x y $.
 nfmov.1 $e |- F/ x ph $.
 nfmov $p |- F/ x E* y ph $=
 ( wmo wnf wtru nftru a1i nfmodv mptru ) ACEBFGABCCHABFGDIJK $.
 $}
 ${
 nfmod.1 $e |- F/ y ph $.
 nfmod.2 $e |- ( ph -> F/ x ps ) $.
 $( (New usage is discouraged.) $) 
 nfmod $p |- ( ph -> F/ x E* y ps ) $=
 ( wnf weq wal wn adantr nfmod2 ) ABCDEABCGCDHCIJFKL $.
 $}
 ${
 nfmo.1 $e |- F/ x ph $.
 $( (New usage is discouraged.) $) 
 nfmo $p |- F/ x E* y ph $=
 ( wmo wnf wtru nftru a1i nfmod mptru ) ACEBFGABCCHABFGDIJK $.
 $}
 ${
 $d x y z $. $d ph z $.
 mof.1 $e |- F/ y ph $.
 mof $p |- ( E* x ph <-> E. y A. x ( ph -> x = y ) ) $=
 ( vz wmo weq wi wal wex dfmo nfv nfim equequ2 imbi2d albidv cbvexv1 bitri
 nfal ) ABFABEGZHZBIZEJABCGZHZBIZCJABEKUBUEECUACBATCDTCLMSUEELECGZUAUDBUFT
 UCAECBNOPQR $.
 $}
 ${
 $d x y z $. $d ph z $.
 mo3.nf $e |- F/ y ph $.
 mo3 $p |- ( E* x ph <->
 A. x A. y ( ( ph /\ [ y / x ] ph ) -> x = y ) ) $=
 ( vz wmo wsb wa weq wi wal nfmo1 nfmov wex dfmo sp spsbim equsb3 imbitrdi
 alrimi anim12d equtr2 syl6 exlimiv sylbi nfs1v pm3.21 alimd com12 aleximi
 imim1d sb8ef mof 3imtr4g moabs sylibr alcoms impbii ) ABFZAABCGZHZBCIZJZC
 KZBKUSVDBABLUSVCCACBDMUSABEIZJZBKZENVCABEOVGVCEVGVAVECEIZHVBVGAVEUTVHVFBP
 VGUTVEBCGVHAVEBCQBCERSUABCEUBUCUDUETTVCUSCBVCBKZCKZABNZUSJUSVJUTCNAVBJZBK
 ZCNVKUSVIUTVMCUTVIVMUTVCVLBABCUFUTAVAVBUTAUGUKUHUIUJABCDULABCDUMUNABUOUPU
 QUR $.
 $}
 ${
 $d x y $.
 mo.nf $e |- F/ y ph $.
 mo $p |- ( E. y A. x ( ph -> x = y ) <->
 A. x A. y ( ( ph /\ [ y / x ] ph ) -> x = y ) ) $=
 ( weq wi wal wex wmo wsb wa mof mo3 bitr3i ) ABCEZFBGCHABIAABCJKOFCGBGABC
 DLABCDMN $.
 $}
 ${
 $d x y $. $d y z ph $. $d x z ps $.
 mo4.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 mo4 $p |- ( E* x ph <-> A. x A. y ( ( ph /\ ps ) -> x = y ) ) $=
 ( vz wmo wa weq wal wex dfmo equequ1 imbi12d cbvalvw biimpi pm2.27 alimdv
 wi sylibr im2anan9 equtr2 syl6com ex com12 exlimiv cbvexvw biimpri ax6evr
 mpcom sylbi pm3.2 imim1d ax7 syl8 com4r impcom impancom eximdv mpi expcom
 aleximi ax5e syl56 exbii 3bitr4i moabs bitri impbii ) ACGZABHZCDIZSZDJZCJ
 ZVJACFIZSZCJZFKZVOACFLZVRVOFBDFIZSZDJZVRVOVRWCVQWBCDVLABVPWAECDFMNOZPWCVQ
 VNCVQWCVNVQWBVMDVQWBVMVKVQWBHVPWAHVLAVQVPBWBWAAVPQBWAQUACDFUBUCUDRUERUJUF
 UKVOBDKZBDGZSZVJWEACKZVOWFCKWFWHWEABCDEUGUHVNAWFCAVNWFAVNHZWCFKZWFWIVPFKW
 JFCUIWIVPWCFAVPVNWCAVPHVMWBDVPAVMWBSAVMBVPWAAVMBVLVPWASABVKVLABULUMCDFUNU
 OUPUQRURUSUTBDFLZTVAVBWFCVCVDVJWFWGVSWJVJWFVRWCFWDVEVTWKVFBDVGVHTVI $.
 $}
 ${
 $d x y $. $d y ph $.
 mo4f.1 $e |- F/ x ps $.
 mo4f.2 $e |- ( x = y -> ( ph <-> ps ) ) $.
 mo4f $p |- ( E* x ph <-> A. x A. y ( ( ph /\ ps ) -> x = y ) ) $=
 ( wmo wsb wa weq wi wal nfv mo3 sbiev anbi2i imbi1i 2albii bitri ) ACGAAC
 DHZIZCDJZKZDLCLABIZUBKZDLCLACDADMNUCUECDUAUDUBTBAABCDEFOPQRS $.
 $}
 $c E! $.
 weu $a wff E! x ph $.
 df-eu $a |- ( E! x ph <-> ( E. x ph /\ E* x ph ) ) $.
 ${
 $d x y $. $d ph y $.
 eu3v $p |- ( E! x ph <-> ( E. x ph /\ E. y A. x ( ph -> x = y ) ) ) $=
 ( weu wex wmo wa weq wi wal df-eu dfmo anbi2i bitri ) ABDABEZABFZGOABCHIB
 JCEZGABKPQOABCLMN $.
 $}
 ${
 $d w x y $. $d x z $. $d y ph $. $d w z ph $.
 eujust $p |- ( E. y A. x ( ph <-> x = y )
 <-> E. z A. x ( ph <-> x = z ) ) $=
 ( vw weq wb wal wex equequ2 bibi2d albidv cbvexvw bitri ) ABCFZGZBHZCIABE
 FZGZBHZEIABDFZGZBHZDIQTCECEFZPSBUDORACEBJKLMTUCEDEDFZSUBBUERUAAEDBJKLMN
 $.
 $( (New usage is discouraged.) $) 
 eujustALT $p |- ( E. y A. x ( ph <-> x = y )
 <-> E. z A. x ( ph <-> x = z ) ) $=
 ( vw weq wal wb wex equequ2 bibi2d albidv sps wn hbnae ax-5 notbid dvelim
 wi df-ex drex1 alrimih naecoms a1i cbv2h syl 3bitr4g pm2.61i ) CDFZCGZABC
 FZHZBGZCIZABDFZHZBGZDIZHUMUQCDUIUMUQHCUIULUPBUIUKUOACDBJKLZMUAUJNZUMNZCGZ
 NUQNZDGZNUNURUTVBVDUTUTDGZCGVBVDHUTVECCDCOCDDOUBUTVAVCCDVAVADGSDCABEFZHZB
 GZNZVADCEVIDPECFZVHUMVJVGULBVJVFUKAECBJKLQRUCVIVCCDEVICPEDFZVHUQVKVGUPBVK
 VFUOAEDBJKLQRUIVAVCHSUTUIUMUQUSQUDUEUFQUMCTUQDTUGUH $.
 $}
 ${
 $d x y z $. $d y z ph $.
 eu6lem $p |- ( E. y A. x ( ph <-> x = y ) <->
 ( E. y A. x ( x = y -> ph ) /\ E. z A. x ( ph -> x = z ) ) ) $=
 ( weq wb wal wex wi wa 19.42v alsyl equvelv sylib pm4.71i albiim biancomi
 equequ2 imbi2d exbii albidv anbi2d bitrid pm5.32ri bitr4i ax6evr 3bitr4ri
 biantru exdistrv bitri ) ABCEZFBGZCHUKAIBGZABDEZIZBGZJZDHZCHUMCHUPDHJULUR
 CULCDEZJZDHULUSDHZJURULULUSDKUQUTDUQUQUSJUTUQUSUQUKUNIBGUSUKAUNBLCDBMNOUS
 ULUQULUMAUKIZBGZJUSUQULUMVCAUKBPQUSVCUPUMUSVBUOBUSUKUNACDBRSUAUBUCUDUETVA
 ULDCUFUHUGTUMUPCDUIUJ $.
 eu6 $p |- ( E! x ph <-> E. y A. x ( ph <-> x = y ) ) $=
 ( weu wex weq wb wal wa wi dfmoeu anbi2i abai 3bitr4ri ancom biimpr alimi
 eu3v eximi exsbim syl biantru 3bitr4i bitri ) ABDZABEZABCFZGZBHZCEZIZUJUF
 UFUJJZIUFAUGJBHCEZIUKUEULUMUFABCKLUFUJMABCRNUJUFIUJUJUFJZIUKUJUJUFMUFUJOU
 NUJUJUGAJZBHZCEUFUIUPCUHUOBAUGPQSABCTUAUBUCUD $.
 eu6im $p |- ( E. y A. x ( ph <-> x = y ) -> E! x ph ) $=
 ( vz weq wi wal wex wa wb weu exsbim anim1i eu6lem eu3v 3imtr4i ) BCEZAFB
 GCHZABDEFBGDHZIABHZSIAQJBGCHABKRTSABCLMABCDNABDOP $.
 $}
 ${
 $d ph z $. $d ps x $. $d x z $. $d ph w y $. $d w x y $.
 eu6w.1 $e |- ( x = z -> ( ph <-> ps ) ) $.
 eu6w $p |- ( E! x ph <-> E. y A. x ( ph <-> x = y ) ) $=
 ( vw wex weq wb wal wa wi wn alimi imbi2d 19.8aw syl eximi wsb weu pm2.21
 alnex sylbir equequ2 albidv biimp wnf equcoms bicomd sbievw sbequ bitr3id
 ja equequ1 imbi12d nfa1w bibi12d nfim 19.38b cbvalvw imbi12i a1i spw nfrd
 id syl5 impbid2 bitr3d ax-mp ax12wlem com12 embantd ancld imbitrrdi mpgbi
 albiim eximdv impbii anbi2i abai eu3v ancom biimpr exsbim biantru 3bitr4i
 3bitr4ri bitri ) ACUAZACHZACDIZJZCKZDHZLZWOWKWKWOMZLWKAWLMZCKZDHZLWPWJWQW
 TWKWQWTWKWOWTWKNZWSWTXAANZCKWSACUCXBWRCAWLUBOUDWSACGIZMZCKDGDGIZWRXDCXEWL
 XCADGCUEPUFQRWNWSDWMWRCAWLUGOSUNWKWTWOWKWSWNDAWSWNMZMZWKXFMZCXFCUHZXGCKZX
 HJWSWNCWRBEGTZGDIZMZCGXCAXKWLXLABECTXCXKBAECECIABABJCEFUIUJUKBCGEULUMZCGD
 UOZUPZUQWMXKXLJZCGXCAXKWLXLXNXOURZUQUSXIWKXFCKZMXJXHAXFCUTXIXSXFWKXIXSXFX
 FXMGKZXQGKZMZCGXFYBJXCWSXTWNYAWRXMCGXPVAWMXQCGXRVAVBVCZVDXFXFCHXIXSXFYBCG
 YCQXIXFCXIVFVEVGVHPVIVJAWSWSWLAMZCKZLWNAWSYEWSWRAYEWRXMCGXPVDAAWLYEAVFWLA
 YEAXKGDTZCDAXKGCTWLYFXKAGCGCIAXKAXKJCGXNUIUJUKXKCDGULUMVKVLVMVGVNAWLCVQVO
 VPVRVLVSVTWKWOWAACDWBWHWOWKLWOWOWKMZLWPWOWOWKWAWKWOWCYGWOWOYEDHWKWNYEDWMY
 DCAWLWDOSACDWERWFWGWI $.
 $}
 ${
 $d x y z $. $d x ps $. $d x th $. $d y z ph $.
 eu6wOLD.x $e |- ( x = z -> ( ph <-> ps ) ) $.
 eu6wOLD.y $e |- ( x = y -> ( ph <-> th ) ) $.
 $( (New usage is discouraged.) $) 
 eu6wOLD $p |- ( E! x ph <-> E. y A. x ( ph <-> x = y ) ) $=
 ( wex weq wb wal wa wi wn alimi imbi2d 19.8aw syl eximi weu pm2.21 sylbir
 alnex equequ2 albidv biimp wnf equequ1 imbi12d nfa1w bibi12d nfim cbvalvw
 ja 19.38b imbi12i a1i spw nfrd syl5 impbid2 bitr3d ax-mp ax12wlem embantd
 id com12 ancld albiim imbitrrdi mpgbi eximdv impbii anbi2i 3bitr4ri ancom
 abai eu3v biimpr exsbim biantru 3bitr4i bitri ) ADUAZADIZADEJZKZDLZEIZMZW
 JWFWFWJNZMWFAWGNZDLZEIZMWKWEWLWOWFWLWOWFWJWOWFOZWNWOWPAOZDLWNADUDWQWMDAWG
 UBPUCWNADFJZNZDLEFEFJZWMWSDWTWGWRAEFDUEQUFRSWIWNEWHWMDAWGUGPTUOWFWOWJWFWN
 WIEAWNWINZNZWFXANZDXADUHZXBDLZXCKWNWIDWMBFEJZNZDFWRABWGXFGDFEUIZUJZUKWHBX
 FKZDFWRABWGXFGXHULZUKUMXDWFXADLZNXEXCAXADUPXDXLXAWFXDXLXAXAXGFLZXJFLZNZDF
 XAXOKWRWNXMWIXNWMXGDFXIUNWHXJDFXKUNUQURZUSXAXADIXDXLXAXODFXPRXDXADXDVGUTV
 AVBQVCVDAWNWNWGANZDLZMWIAWNXRWNWMAXRWMXGDFXIUSAAWGXRAVGWGAXRACDEHVEVHVFVA
 VIAWGDVJVKVLVMVHVNVOWFWJVRADEVSVPWJWFMWJWJWFNZMWKWJWJWFVRWFWJVQXSWJWJXREI
 WFWIXREWHXQDAWGVTPTADEWASWBWCWD $.
 $}
 ${
 $d x y z $. $d ph z $.
 euf.1 $e |- F/ y ph $.
 euf $p |- ( E! x ph <-> E. y A. x ( ph <-> x = y ) ) $=
 ( vz weu weq wb wal wex eu6 nfbi nfal equequ2 bibi2d albidv cbvexv1 bitri
 nfv ) ABFABEGZHZBIZEJABCGZHZBIZCJABEKUBUEECUACBATCDTCSLMUEESECGZUAUDBUFTU
 CAECBNOPQR $.
 $}
 euex $p |- ( E! x ph -> E. x ph ) $=
 ( weu wex wmo df-eu simplbi ) ABCABDABEABFG $.
 eumo $p |- ( E! x ph -> E* x ph ) $=
 ( weu wex wmo df-eu simprbi ) ABCABDABEABFG $.
 ${
 eumoi.1 $e |- E! x ph $.
 eumoi $p |- E* x ph $=
 ( weu wmo eumo ax-mp ) ABDABECABFG $.
 $}
 exmoeub $p |- ( E. x ph -> ( E* x ph <-> E! x ph ) ) $=
 ( weu wex wmo df-eu baibr ) ABCABDABEABFG $.
 exmoeu $p |- ( E. x ph <-> ( E* x ph -> E! x ph ) ) $=
 ( wex wmo weu wi exmoeub biimpd nexmo con1i euex ja impbii ) ABCZABDZABEZFN
 OPABGHOPNNOABIJABKLM $.
 moeuex $p |- ( E* x ph -> ( E. x ph <-> E! x ph ) ) $=
 ( weu wex wmo df-eu rbaibr ) ABCABDABEABFG $.
 moeu $p |- ( E* x ph <-> ( E. x ph -> E! x ph ) ) $=
 ( wmo wex wi weu moabs exmoeub pm5.74i bitri ) ABCZABDZKELABFZEABGLKMABHIJ
 $.
 eubi $p |- ( A. x ( ph <-> ps ) -> ( E! x ph <-> E! x ps ) ) $=
 ( wb wal wex wmo wa weu exbi mobi anbi12d df-eu 3bitr4g ) ABDCEZACFZACGZHBC
 FZBCGZHACIBCIOPRQSABCJABCKLACMBCMN $.
 ${
 eubii.1 $e |- ( ph <-> ps ) $.
 eubii $p |- ( E! x ph <-> E! x ps ) $=
 ( wb weu eubi mpg ) ABEACFBCFECABCGDH $.
 $}
 ${
 $d x ph $.
 eubidv.1 $e |- ( ph -> ( ps <-> ch ) ) $.
 eubidv $p |- ( ph -> ( E! x ps <-> E! x ch ) ) $=
 ( wb wal weu alrimiv eubi syl ) ABCFZDGBDHCDHFALDEIBCDJK $.
 $}
 ${
 eubid.1 $e |- F/ x ph $.
 eubid.2 $e |- ( ph -> ( ps <-> ch ) ) $.
 eubid $p |- ( ph -> ( E! x ps <-> E! x ch ) ) $=
 ( wb wal weu alrimi eubi syl ) ABCGZDHBDICDIGAMDEFJBCDKL $.
 $}
 ${
 $d x y $. $d y ph $.
 $( (New usage is discouraged.) $) 
 nfeu1ALT $p |- F/ x E! x ph $=
 ( vy weu weq wb wal wex eu6 nfexa2 nfxfr ) ABDABCEFZBGCHBABCILBCJK $.
 $}
 nfeu1 $p |- F/ x E! x ph $=
 ( weu wex wmo wa df-eu nfe1 nfmo1 nfan nfxfr ) ABCABDZABEZFBABGLMBABHABIJK
 $.
 ${
 nfeud2.1 $e |- F/ y ph $.
 nfeud2.2 $e |- ( ( ph /\ -. A. x x = y ) -> F/ x ps ) $.
 $( (New usage is discouraged.) $) 
 nfeud2 $p |- ( ph -> F/ x E! y ps ) $=
 ( weu wex wmo wa df-eu nfexd2 nfmod2 nfand nfxfrd ) BDGBDHZBDIZJACBDKAPQC
 ABCDEFLABCDEFMNO $.
 $}
 ${
 $d x y $.
 nfeudw.1 $e |- F/ y ph $.
 nfeudw.2 $e |- ( ph -> F/ x ps ) $.
 nfeudw $p |- ( ph -> F/ x E! y ps ) $=
 ( weu wex wmo wa df-eu nfexd nfmodv nfand nfxfrd ) BDGBDHZBDIZJACBDKAPQCA
 BCDEFLABCDEFMNO $.
 $}
 ${
 nfeud.1 $e |- F/ y ph $.
 nfeud.2 $e |- ( ph -> F/ x ps ) $.
 $( (New usage is discouraged.) $) 
 nfeud $p |- ( ph -> F/ x E! y ps ) $=
 ( wnf weq wal wn adantr nfeud2 ) ABCDEABCGCDHCIJFKL $.
 $}
 ${
 $d x y $.
 nfeuw.1 $e |- F/ x ph $.
 nfeuw $p |- F/ x E! y ph $=
 ( weu wnf wtru nftru a1i nfeudw mptru ) ACEBFGABCCHABFGDIJK $.
 $}
 ${
 nfeu.1 $e |- F/ x ph $.
 $( (New usage is discouraged.) $) 
 nfeu $p |- F/ x E! y ph $=
 ( weu wnf wtru nftru a1i nfeud mptru ) ACEBFGABCCHABFGDIJK $.
 $}
 $( (New usage is discouraged.) $) 
 dfeu $p |- ( E! x ph <-> ( E. x ph /\ E* x ph ) ) $=
 ( wex weu wa wi wmo abai euex pm4.71ri moeu anbi2i 3bitr4i ) ABCZABDZENNOFZ
 EONABGZENOHONABIJQPNABKLM $.
 ${
 $d x y $. $d y ph $.
 $( (New usage is discouraged.) $) 
 dfmo2 $p |- ( E* x ph <-> E. y A. x ( ph -> x = y ) ) $=
 ( wmo wex weu wi weq wb wal moeu eu6 imbi2i dfmoeu 3bitri ) ABDABEZABFZGP
 ABCHZIBJCEZGARGBJCEABKQSPABCLMABCNO $.
 $}
 ${
 $d x y z $.
 euequ $p |- E! x x = y $=
 ( vz weq weu wex wi wal ax6ev equeuclr alrimiv eximii eu3v mpbir2an ) ABD
 ZAEOAFOACDGZAHZCFABICBDZQCCBIRPACABJKLOACMN $.
 $}
 ${
 $d w y z $. $d ph z w $. $d w x z $.
 sb8eulem.nfsb $e |- F/ y [ w / x ] ph $.
 sb8eulem $p |- ( E! x ph <-> E! y [ y / x ] ph ) $=
 ( vz weq wb wal wex wsb weu sb8v equsb3 sblbis albii nfv nfbi sbequ eu6
 equequ1 bibi12d cbvalv1 3bitri exbii 3bitr4i ) ABFGZHZBIZFJABCKZCFGZHZCIZ
 FJABLUJCLUIUMFUIUHBDKZDIABDKZDFGZHZDIUMUHBDMUNUQDUGUPABDBDFNOPUQULDCUOUPC
 EUPCQRULDQDCGUOUJUPUKADCBSDCFUAUBUCUDUEABFTUJCFTUF $.
 $}
 ${
 $d w x y $. $d ph w $.
 sb8euv.nf $e |- F/ y ph $.
 sb8euv $p |- ( E! x ph <-> E! y [ y / x ] ph ) $=
 ( vw nfsbv sb8eulem ) ABCEABECDFG $.
 $}
 ${
 $d w y $. $d ph w $. $d w x $.
 sb8eu.1 $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 sb8eu $p |- ( E! x ph <-> E! y [ y / x ] ph ) $=
 ( vw nfsb sb8eulem ) ABCEABECDFG $.
 $( (New usage is discouraged.) $) 
 sb8mo $p |- ( E* x ph <-> E* y [ y / x ] ph ) $=
 ( wex weu wi wsb wmo sb8e sb8eu imbi12i moeu 3bitr4i ) ABEZABFZGABCHZCEZQ
 CFZGABIQCIORPSABCDJABCDKLABMQCMN $.
 $}
 ${
 $d x y $. $d x z ps $. $d y z ph $.
 cbvmovw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbvmovw $p |- ( E* x ph <-> E* y ps ) $=
 ( vz weq wi wal wex wmo equequ1 imbi12d cbvalvw exbii dfmo 3bitr4i ) ACFG
 ZHZCIZFJBDFGZHZDIZFJACKBDKTUCFSUBCDCDGABRUAECDFLMNOACFPBDFPQ $.
 $}
 ${
 $d x y z $. $d ph z $. $d ps z $.
 cbvmow.1 $e |- F/ y ph $.
 cbvmow.2 $e |- F/ x ps $.
 cbvmow.3 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbvmow $p |- ( E* x ph <-> E* y ps ) $=
 ( vz weq wi wal wex wmo nfv nfim equequ1 imbi12d cbvalv1 exbii dfmo
 3bitr4i ) ACHIZJZCKZHLBDHIZJZDKZHLACMBDMUDUGHUCUFCDAUBDEUBDNOBUECFUECNOCD
 IABUBUEGCDHPQRSACHTBDHTUA $.
 $}
 ${
 cbvmo.1 $e |- F/ y ph $.
 cbvmo.2 $e |- F/ x ps $.
 cbvmo.3 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbvmo $p |- ( E* x ph <-> E* y ps ) $=
 ( wmo wsb sb8mo sbie mobii bitri ) ACHACDIZDHBDHACDEJNBDABCDFGKLM $.
 $}
 ${
 $d x y $. $d x ps $. $d y ph $.
 cbveuvw.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbveuvw $p |- ( E! x ph <-> E! y ps ) $=
 ( wex wmo wa weu cbvexvw cbvmovw anbi12i df-eu 3bitr4i ) ACFZACGZHBDFZBDG
 ZHACIBDIOQPRABCDEJABCDEKLACMBDMN $.
 $}
 ${
 $d x y $.
 cbveuw.1 $e |- F/ y ph $.
 cbveuw.2 $e |- F/ x ps $.
 cbveuw.3 $e |- ( x = y -> ( ph <-> ps ) ) $.
 cbveuw $p |- ( E! x ph <-> E! y ps ) $=
 ( wex wmo wa weu cbvexv1 cbvmow anbi12i df-eu 3bitr4i ) ACHZACIZJBDHZBDIZ
 JACKBDKQSRTABCDEFGLABCDEFGMNACOBDOP $.
 $}
 ${
 cbveu.1 $e |- F/ y ph $.
 cbveu.2 $e |- F/ x ps $.
 cbveu.3 $e |- ( x = y -> ( ph <-> ps ) ) $.
 $( (New usage is discouraged.) $) 
 cbveu $p |- ( E! x ph <-> E! y ps ) $=
 ( weu wsb sb8eu sbie eubii bitri ) ACHACDIZDHBDHACDEJNBDABCDFGKLM $.
 $( (New usage is discouraged.) $) 
 cbveuALT $p |- ( E! x ph <-> E! y ps ) $=
 ( wex wmo wa weu cbvex cbvmo anbi12i df-eu 3bitr4i ) ACHZACIZJBDHZBDIZJAC
 KBDKQSRTABCDEFGLABCDEFGMNACOBDOP $.
 $}
 ${
 $d x y $.
 eu2.nf $e |- F/ y ph $.
 eu2 $p |- ( E! x ph <->
 ( E. x ph /\ A. x A. y ( ( ph /\ [ y / x ] ph ) -> x = y ) ) ) $=
 ( weu wex wmo wa wsb weq wi wal df-eu mo3 anbi2i bitri ) ABEABFZABGZHQAAB
 CIHBCJKCLBLZHABMRSQABCDNOP $.
 $}
 ${
 $d x y $.
 eu1.nf $e |- F/ y ph $.
 eu1 $p |- ( E! x ph <->
 E. x ( ph /\ A. y ( [ y / x ] ph -> x = y ) ) ) $=
 ( wsb weu weq wb wal wex wi wa nfs1v sb8euv sb6rfv equcom imbi2i anbi12ci
 euf albii albiim bitr4i exbii 3bitr4i ) ABCEZCFUECBGZHCIZBJABFAUEBCGZKZCI
 ZLZBJUECBABCMSABCDNUKUGBUKUEUFKZCIZUFUEKCIZLUGAUNUJUMABCDOUIULCUHUFUEBCPQ
 TRUEUFCUAUBUCUD $.
 $}
 ${
 euor.nf $e |- F/ x ph $.
 euor $p |- ( ( -. ph /\ E! x ps ) -> E! x ( ph \/ ps ) ) $=
 ( wn weu wo nfn biorf eubid biimpa ) AEZBCFABGZCFLBMCACDHABIJK $.
 $}
 ${
 $d x ph $.
 euorv $p |- ( ( -. ph /\ E! x ps ) -> E! x ( ph \/ ps ) ) $=
 ( wn weu wo biorf eubidv biimpa ) ADZBCEABFZCEJBKCABGHI $.
 $}
 euor2 $p |- ( -. E. x ph -> ( E! x ( ph \/ ps ) <-> E! x ps ) ) $=
 ( wex wn wo nfe1 nfn wb 19.8a biorf bicomd nsyl5 eubid ) ACDZEABFZBCOCACGHA
 OPBIACJAEBPABKLMN $.
 ${
 $d w x z $. $d w y z $. $d w ph $.
 sbmo $p |- ( [ y / x ] E* z ph <-> E* z [ y / x ] ph ) $=
 ( vw weq wi wal wex wsb wmo sbex nfv sblim sbalv exbii bitri dfmo 3bitr4i
 sbbii ) ADEFZGZDHZEIZBCJZABCJZUAGZDHZEIZADKZBCJUFDKUEUCBCJZEIUIUCEBCLUKUH
 EUBUGBCDAUABCUABMNOPQUJUDBCADERTUFDERS $.
 $}
 ${
 $d x y $. $d y ph $. $d x ps $.
 eu4.1 $e |- ( x = y -> ( ph <-> ps ) ) $.
 eu4 $p |- ( E! x ph <-> ( E. x ph /\
 A. x A. y ( ( ph /\ ps ) -> x = y ) ) ) $=
 ( weu wex wmo wa weq wi wal df-eu mo4 anbi2i bitri ) ACFACGZACHZIQABICDJK
 DLCLZIACMRSQABCDENOP $.
 $}
 euimmo $p |- ( A. x ( ph -> ps ) -> ( E! x ps -> E* x ph ) ) $=
 ( weu wmo wi wal eumo moim syl5 ) BCDBCEABFCGACEBCHABCIJ $.
 euim $p |- ( ( E. x ph /\ A. x ( ph -> ps ) ) -> ( E! x ps -> E! x ph ) ) $=
 ( wi wal weu wmo wex euimmo exmoeub biimpd sylan9r ) ABDCEBCFACGZACHZACFZAB
 CINMOACJKL $.
 ${
 moanimlem.1 $e |- ( ph -> ( E* x ps <-> E* x ( ph /\ ps ) ) ) $.
 moanimlem.2 $e |- ( E. x ( ph /\ ps ) -> ph ) $.
 moanimlem $p |- ( E* x ( ph /\ ps ) <-> ( ph -> E* x ps ) ) $=
 ( wa wmo wi biimprcd wex nexmo nsyl5 moan ja impbii ) ABFZCGZABCGZHARQDIA
 RQPCJAQEPCKLBACMNO $.
 $}
 ${
 $d x ph $.
 moanimv $p |- ( E* x ( ph /\ ps ) <-> ( ph -> E* x ps ) ) $=
 ( wa ibar mobidv simpl exlimiv moanimlem ) ABCABABDZCABEFJACABGHI $.
 $}
 ${
 moanim.1 $e |- F/ x ph $.
 moanim $p |- ( E* x ( ph /\ ps ) <-> ( ph -> E* x ps ) ) $=
 ( wa ibar mobid simpl exlimi moanimlem ) ABCABABEZCDABFGKACDABHIJ $.
 euan $p |- ( E! x ( ph /\ ps ) <-> ( ph /\ E! x ps ) ) $=
 ( wa weu wex euex simpl exlimi syl ibar eubid biimprcd jcai biimpa impbii
 ) ABEZCFZABCFZESATSRCGARCHRACDABIJKATSABRCDABLMZNOATSUAPQ $.
 $}
 moanmo $p |- E* x ( ph /\ E* x ph ) $=
 ( wmo wa wi id nfmo1 moanim mpbir ancom mobii ) AABCZDZBCLADZBCZOLLELFLABAB
 GHIMNBALJKI $.
 moaneu $p |- E* x ( ph /\ E! x ph ) $=
 ( wmo wa weu moanmo eumo anim2i moimi ax-mp ) AABCZDZBCAABEZDZBCABFNLBMKAAB
 GHIJ $.
 ${
 $d x ph $.
 euanv $p |- ( E! x ( ph /\ ps ) <-> ( ph /\ E! x ps ) ) $=
 ( weu wex euex simpl exlimiv syl ibar eubidv biimprcd jcai biimpa impbii
 wa ) ABPZCDZABCDZPRASRQCEAQCFQACABGHIASRABQCABJKZLMASRTNO $.
 $}
 ${
 $d x y $. $d y ph $. $d y ps $.
 mopick $p |- ( ( E* x ph /\ E. x ( ph /\ ps ) ) -> ( ph -> ps ) ) $=
 ( vy wmo wa wex wi weq wal dfmo pm3.45 aleximi ax12ev2 syl6 syl5d exlimiv
 sp sylbi imp ) ACEZABFZCGZABHZUAACDIZHZCJZDGUCUDHZACDKUGUHDUGAUEUCBUFCRUG
 UCUEBFZCGUEBHUFUBUICAUEBLMBCDNOPQST $.
 $}
 ${
 moexexlem.1 $e |- F/ y ph $.
 moexexlem.2 $e |- F/ y E* x ph $.
 moexexlem.3 $e |- F/ x E* y E. x ( ph /\ ps ) $.
 moexexlem $p |- ( ( E* x ph /\ A. x E* y ps ) -> E* y E. x ( ph /\ ps ) )
 $=
 ( wmo wal wa wex wi nfmo1 nfa1 nfim mopick ex com23 alrimd moim spsd syl6
 exlimd wn nfex exsimpl exlimi nexmo nsyl5 a1d pm2.61d1 imp ) ACHZBDHZCIZA
 BJCKZDHZUMACKZUOUQLZUMAUSCACMUOUQCUNCNGOUMAUPBLZDIZUSUMAUTDFEUMUPABUMUPAB
 LABCPQRSVAUNUQCUPBDTUAUBUCURUDUQUOUPDKURUQUPURDADCEUEABCUFUGUPDUHUIUJUKUL
 $.
 $}
 ${
 $d x y $.
 2moexv $p |- ( E* x E. y ph -> A. y E* x ph ) $=
 ( wex wmo nfe1 nfmov 19.8a moimi alrimi ) ACDZBEABECKCBACFGAKBACHIJ $.
 $d y ph $.
 moexexvw $p |- ( ( E* x ph /\ A. x E* y ps ) -> E* y E. x ( ph /\ ps ) ) $=
 ( nfv wmo wa wex nfe1 nfmov moexexlem ) ABCDADEACFDEABGZCHCDLCIJK $.
 $}
 ${
 $d x y $.
 2moswapv $p |- ( A. x E* y ph -> ( E* x E. y ph -> E* y E. x ph ) ) $=
 ( wmo wal wex nfmov moexexlem expcom 19.8a pm4.71ri exbii mobii imbitrrdi
 wa nfe1 ) ACDBEZACFZBDZRAOZBFZCDZABFZCDSQUBRABCACPZRCBUDGUABCTBPGHIUCUACA
 TBARACJKLMN $.
 $}
 ${
 $d x y $.
 2euswapv $p |- ( A. x E* y ph -> ( E! x E. y ph -> E! y E. x ph ) ) $=
 ( wmo wal wex wa weu wi excomim a1i 2moswapv anim12d df-eu 3imtr4g ) ACDB
 EZACFZBFZQBDZGABFZCFZTCDZGQBHTCHPRUASUBRUAIPABCJKABCLMQBNTCNO $.
 2euexv $p |- ( E! x E. y ph -> E. y E! x ph ) $=
 ( wex weu wa df-eu excom nfe1 nfmov 19.8a moimi moeu sylib eximd biimtrid
 wmo wi impcom sylbi ) ACDZBEUABDZUABQZFABEZCDZUABGUCUBUEUBABDZCDUCUEABCHU
 CUFUDCUACBACIJUCABQUFUDRAUABACKLABMNOPST $.
 2exeuv $p |- ( ( E! x E. y ph /\ E! y E. x ph ) -> E! x E! y ph ) $=
 ( wex weu wa wmo eumo euex moimi syl 2euexv anim12ci df-eu sylibr ) ACDZB
 EZABDCEZFACEZBDZSBGZFSBEQUARTQPBGUAPBHSPBACIJKACBLMSBNO $.
 $}
 eupick $p |- ( ( E! x ph /\ E. x ( ph /\ ps ) ) -> ( ph -> ps ) ) $=
 ( weu wmo wa wex wi eumo mopick sylan ) ACDACEABFCGABHACIABCJK $.
 eupicka $p |- ( ( E! x ph /\ E. x ( ph /\ ps ) ) -> A. x ( ph -> ps ) ) $=
 ( weu wa wex wi nfeu1 nfe1 nfan eupick alrimi ) ACDZABEZCFZEABGCMOCACHNCIJA
 BCKL $.
 eupickb $p |- ( ( E! x ph /\ E! x ps /\ E. x ( ph /\ ps ) ) ->
 ( ph <-> ps ) ) $=
 ( weu wa wex w3a wi eupick 3adant2 exancom sylan2b 3adant1 impbid ) ACDZBCD
 ZABECFZGABOQABHPABCIJPQBAHZOQPBAECFRABCKBACILMN $.
 eupickbi $p |- ( E! x ph -> ( E. x ( ph /\ ps ) <-> A. x ( ph -> ps ) ) ) $=
 ( weu wa wex wi wal eupicka ex euex exintr syl5com impbid ) ACDZABECFZABGCH
 ZOPQABCIJOACFQPACKABCLMN $.
 mopick2 $p |- ( ( E* x ph /\ E. x ( ph /\ ps ) /\ E. x ( ph /\ ch ) ) ->
 E. x ( ph /\ ps /\ ch ) ) $=
 ( wmo wa wex w3a nfmo1 nfe1 nfan mopick ancld anim1d df-3an imbitrrdi eximd
 3impia ) ADEZABFZDGZACFZDGABCHZDGSUAFZUBUCDSUADADITDJKUDUBTCFUCUDATCUDABABD
 LMNABCOPQR $.
 ${
 moexex.1 $e |- F/ y ph $.
 $( (New usage is discouraged.) $) 
 moexex $p |- ( ( E* x ph /\ A. x E* y ps ) -> E* y E. x ( ph /\ ps ) ) $=
 ( nfmo wa wex nfe1 moexexlem ) ABCDEADCEFABGZCHCDKCIFJ $.
 $}
 ${
 $d y ph $.
 $( (New usage is discouraged.) $) 
 moexexv $p |- ( ( E* x ph /\ A. x E* y ps ) -> E* y E. x ( ph /\ ps ) ) $=
 ( nfv moexex ) ABCDADEF $.
 $}
 $( (New usage is discouraged.) $) 
 2moex $p |- ( E* x E. y ph -> A. y E* x ph ) $=
 ( wex wmo nfe1 nfmo 19.8a moimi alrimi ) ACDZBEABECKCBACFGAKBACHIJ $.
 $( (New usage is discouraged.) $) 
 2euex $p |- ( E! x E. y ph -> E. y E! x ph ) $=
 ( wex weu wa df-eu excom nfe1 nfmo wi 19.8a moimi moeu sylib eximd biimtrid
 wmo impcom sylbi ) ACDZBEUABDZUABRZFABEZCDZUABGUCUBUEUBABDZCDUCUEABCHUCUFUD
 CUACBACIJUCABRUFUDKAUABACLMABNOPQST $.
 2eumo $p |- ( E! x E* y ph -> E* x E! y ph ) $=
 ( weu wmo wi euimmo eumo mpg ) ACDZACEZFKBDJBEFBJKBGACHI $.
 2eu2ex $p |- ( E! x E! y ph -> E. x E. y ph ) $=
 ( weu wex euex eximi syl ) ACDZBDIBEACEZBEIBFIJBACFGH $.
 $( (New usage is discouraged.) $) 
 2moswap $p |- ( A. x E* y ph -> ( E* x E. y ph -> E* y E. x ph ) ) $=
 ( wmo wal wex wa nfe1 moexex expcom 19.8a pm4.71ri exbii mobii imbitrrdi )
 ACDBEZACFZBDZQAGZBFZCDZABFZCDRPUAQABCACHIJUBTCASBAQACKLMNO $.
 $( (New usage is discouraged.) $) 
 2euswap $p |- ( A. x E* y ph -> ( E! x E. y ph -> E! y E. x ph ) ) $=
 ( wmo wal wex wa weu wi excomim a1i 2moswap anim12d df-eu 3imtr4g ) ACDBEZA
 CFZBFZQBDZGABFZCFZTCDZGQBHTCHPRUASUBRUAIPABCJKABCLMQBNTCNO $.
 $( (New usage is discouraged.) $) 
 2exeu $p |- ( ( E! x E. y ph /\ E! y E. x ph ) -> E! x E! y ph ) $=
 ( wex weu wa wmo eumo euex moimi syl 2euex anim12ci df-eu sylibr ) ACDZBEZA
 BDCEZFACEZBDZSBGZFSBEQUARTQPBGUAPBHSPBACIJKACBLMSBNO $.
 ${
 $d x y z w $. $d z w ph $.
 2mo2 $p |- ( ( E* x E. y ph /\ E* y E. x ph ) <->
 E. z E. w A. x A. y ( ph -> ( x = z /\ y = w ) ) ) $=
 ( wex weq wi wal wa wmo exdistrv jcab 2albii 19.26-2 19.23v albii anbi12i
 alcom dfmo bitri 3bitri 2exbii 3bitr4ri ) ACFZBDGZHZBIZABFZCEGZHZCIZJZEFD
 FUHDFZULEFZJAUFUJJHZCIBIZEFDFUEBKZUICKZJUHULDELUQUMDEUQAUFHZAUJHZJZCIBIUT
 CIZBIZVACIBIZJUMUPVBBCAUFUJMNUTVABCOVDUHVEULVCUGBAUFCPQVEVABIZCIULVABCSVF
 UKCAUJBPQUARUBUCURUNUSUOUEBDTUICETRUD $.
 $}
 ${
 $d x y z w $. $d z w ph $.
 2mo $p |- ( E. z E. w A. x A. y ( ph -> ( x = z /\ y = w ) ) <->
 A. x A. y A. z A. w ( ( ph /\ [ z / x ] [ w / y ] ph ) ->
 ( x = z /\ y = w ) ) ) $=
 ( weq wa wi wal wex wsb wmo nfmo1 nfe1 nfmov nfan 19.8a spsbe sbimi nfv
 2mo2 biimpi 19.21bbi syl2ani sbcom2 sylbi anim12ii alrimi alrimivv sylbir
 mo3 nfs1v nfsbv pm3.21 imim1d alimd aleximi 2nexaln 2sb8ef xchnxbi pm2.21
 com12 wn 2alimi 2eximi 19.23bi pm2.61d1 impbii alrot4 bitri ) ABDFZCEFZGZ
 HZCIZBIZEJZDJZAACEKZBDKZGZVMHZCIZBIZEIZDIZWBEIDICIBIVRWFVRACJZBLZABJZCLZG
 ZWFABCDEUAWKWDDEWKWCBWHWJBWGBMWIBCABNOPWKWBCWHWJCWGCBACNOWICMPWHWAVKWJVLA
 WHWGWGBDKZVKVTACQVSWGBDACERSWHWGWLGVKHZBDWHWMDIBIWGBDWGDTUKUBUCUDAWJWIWIC
 EKZVLVTABQVTABDKZCEKWNACEBDUEWOWICEABDRSUFWJWIWNGVLHZCEWJWPEICIWICEWIETUK
 UBUCUDUGUHUHUIUJWFVTEJZDJZVRWEWQVQDWDVTVPEVTWDVPVTWCVOBVSBDULVTWBVNCVSBDC
 ACEULUMVTAWAVMVTAUNUOUPUPVBUQUQWRVCAVCZCIBIZVRWGBJWTWRABCURABCDEAETADTUSU
 TWTVREWTEJVRDWTVPDEWSVNBCAVMVAVDVEVFVFUFVGVHWBDEBCVIVJ $.
 $}
 ${
 $d z w ph $. $d x y ps $. $d x y z w $.
 2mos.1 $e |- ( ( x = z /\ y = w ) -> ( ph <-> ps ) ) $.
 2mos $p |- ( E. z E. w A. x A. y ( ph -> ( x = z /\ y = w ) ) <->
 A. x A. y A. z A. w ( ( ph /\ ps ) -> ( x = z /\ y = w ) ) ) $=
 ( weq wa wi wal wex wsb 2mo 2sbievw anbi2i imbi1i 2albii bitri ) ACEHDFHI
 ZJDKCKFLELAADFMCEMZIZTJZFKEKZDKCKABIZTJZFKEKZDKCKACDEFNUDUGCDUCUFEFUBUETU
 ABAABCDFEGOPQRRS $.
 $}
 $( (New usage is discouraged.) $) 
 2eu1 $p |- ( A. x E* y ph ->
 ( E! x E! y ph <-> ( E! x E. y ph /\ E! y E. x ph ) ) ) $=
 ( wmo wal weu wex wa wi 2eu2ex moeu albii euim sylan2b pm2.43b 2euswap syld
 ex syl jcad 2exeu impbid1 ) ACDZBEZACFZBFZACGZBFZABGCFZHUDUFUHUIUDUFUHUFUGB
 GZUDUFUHIZIABCJUJUDUKUDUJUGUEIZBEUKUCULBACKLUGUEBMNRSOZUDUFUHUIUMABCPQTABCU
 AUB $.
 ${
 $d x y $.
 2eu1v $p |- ( A. x E* y ph ->
 ( E! x E! y ph <-> ( E! x E. y ph /\ E! y E. x ph ) ) ) $=
 ( wmo wal weu wex wa wi 2eu2ex moeu albii sylan2b ex syl pm2.43b 2euswapv
 euim syld jcad 2exeuv impbid1 ) ACDZBEZACFZBFZACGZBFZABGCFZHUDUFUHUIUDUFU
 HUFUGBGZUDUFUHIZIABCJUJUDUKUDUJUGUEIZBEUKUCULBACKLUGUEBRMNOPZUDUFUHUIUMAB
 CQSTABCUAUB $.
 $}
 $( (New usage is discouraged.) $) 
 2eu2 $p |- ( E! y E. x ph -> ( E! x E! y ph <-> E! x E. y ph ) ) $=
 ( wex weu wmo wi eumo 2moex wa 2eu1 simpl biimtrdi 3syl 2exeu expcom impbid
 wal ) ABDZCEZACEBEZACDBEZTSCFACFBRZUAUBGSCHACBIUCUAUBTJUBABCKUBTLMNUBTUAABC
 OPQ $.
 $( (New usage is discouraged.) $) 
 2eu3 $p |- ( A. x A. y ( E* x ph \/ E* y ph ) ->
 ( ( E! x E! y ph /\ E! y E! x ph ) <-> ( E! x E. y ph /\ E! y E. x ph ) ) ) $=
 ( wmo wo wal weu wa wb nfmo1 19.31 albii nfal 19.32 bitri 2eu1 biimpd ancom
 wex 2exeu imbitrdi jaoa ancomsd ancoms jca impbid1 sylbi ) ABDZACDZECFZBFZU
 HCFZUIBFZEZACGBGZABGCGZHZACSBGZABSCGZHZIUKULUIEZBFUNUJVABUHUICACJKLULUIBUHB
 CABJMNOUNUQUTUNUPUOUTULUPUTUMUOULUPUSURHZUTULUPVBACBPQUSURRUAUMUOUTABCPQUBU
 CUTUOUPABCTUSURUPACBTUDUEUFUG $.
 ${
 $d x y z w $. $d z w ph $.
 2eu4 $p |- ( ( E! x E. y ph /\ E! y E. x ph ) <->
 ( E. x E. y ph /\ E. z E. w A. x A. y ( ph -> ( x = z /\ y = w ) ) ) ) $=
 ( wex weu wa wmo weq wi wal df-eu excom bianbi anbi12i anandi 2mo2 anbi2i
 3bitr2i ) ACFZBGZABFZCGZHUABFZUABIZHZUEUCCIZHZHUEUFUHHZHUEABDJCEJHKCLBLEF
 DFZHUBUGUDUIUABMUDUCCFUHUEUCCMACBNOPUEUFUHQUJUKUEABCDERST $.
 2eu5 $p |- ( ( E! x E! y ph /\ A. x E* y ph ) <->
 ( E. x E. y ph /\ E. z E. w A. x A. y ( ph -> ( x = z /\ y = w ) ) ) ) $=
 ( weu wmo wal wa wex weq wi 2eu1v pm5.32ri eumo 2moexv syl adantl pm4.71i
 2eu4 3bitr2i ) ACFBFZACGBHZIACJZBFZABJZCFZIZUCIUHUDBJABDKCEKILCHBHEJDJIUC
 UBUHABCMNUHUCUGUCUEUGUFCGUCUFCOACBPQRSABCDETUA $.
 $}
 ${
 $d x y z w $. $d z w ph $.
 2eu6 $p |- ( ( E! x E. y ph /\ E! y E. x ph ) <->
 E. z E. w A. x A. y ( ph <-> ( x = z /\ y = w ) ) ) $=
 ( wex weu wa weq wi wal wb 2eu4 imim2i sps exlimd syli wsb 2alimi 2eximi
 nfia1 nfa1 nfv simpl ax12v com12 spsd nfs1v sbequ1 imim2d al2imi sb6 2sb6
 simpr bitr3i imbitrdi sylcom ancld 2albiim imbitrrdi exlimi 2eximdv 2exsb
 imp biimpr sylibr biimp jca impbii bitri ) ACFZBGABFCGHVKBFZABDIZCEIZHZJZ
 CKZBKZEFDFZHZAVOLZCKZBKZEFDFZABCDEMVTWDVLVSWDVLVRWCDEVKVRWCJBVQWBBUAVKVRV
 RVOAJZCKBKZHWCVKVRWFVKVRVMVKJZBKZWFVKVQWHBVQVKWHVKVQVMWHVQAVMCVPCUBZVMCUC
 VPAVMJCVOVMAVMVNUDNOPVKBDUEQUFUGVRWHVMACERZJZBKZWFVQWGWKBVQVKWJVMVQAWJCWI
 ACEUHVPAWJJCAVPVNWJVOVNAVMVNUNNACEUIQOPUJUKWLWJBDRWFWJBDULABCDEUMUOUPUQUR
 AVOBCUSUTVAVBVDWDVLVSWDWFEFDFVLWCWFDEWAWEBCAVOVESTABCDEVCVFWCVRDEWAVPBCAV
 OVGSTVHVIVJ $.
 $}
 $( (New usage is discouraged.) $) 
 2eu7 $p |- ( ( E! x E. y ph /\ E! y E. x ph ) <->
 E! x E! y ( E. x ph /\ E. y ph ) ) $=
 ( wex weu wa nfe1 nfeu euan ancom eubii 3bitri 3bitr4ri ) ABDZCEZACDZFZBEOP
 BEZFNPFZCEZBEROFOPBNBCABGHITQBTPNFZCEPOFQSUACNPJKPNCACGIPOJLKROJM $.
 $( (New usage is discouraged.) $) 
 2eu8 $p |- ( E! x E! y ( E. x ph /\ E. y ph ) <->
 E! x E! y ( E! x ph /\ E. y ph ) ) $=
 ( wex wa 2eu2 pm5.32i nfeu1 nfeu euan ancom eubii nfe1 3bitri 3bitr4ri 2eu7
 weu 3bitr3ri ) ACDZBQZABQZCQZEZTABDZCQZEUASEZCQZBQZUDSECQBQTUBUEACBFGUBSEZB
 QUBTEUHUCUBSBUABCABHIJUGUIBUGSUAEZCQSUBEUIUFUJCUASKLSUACACMJSUBKNLTUBKOABCP
 R $.
 ${
 $d x y $.
 euae $p |- ( E! x T. <-> A. x x = y ) $=
 ( wtru weq wi wal wex wa extru biantrur hbaev 19.8w wn hbnaev alnex sylib
 weu con4i impbii trut albii exbii bitri eu3v 3bitr4ri ) CABDZEZAFZBGZCAGZ
 UIHUFAFZCAQUJUIAIJUKUKBGZUIUKULUKBABBKLUKULUKMZUMBFULMABBNUKBOPRSUKUHBUFU
 GAUFTUAUBUCCABUDUE $.
 exists1 $p |- ( E! x x = x <-> A. x x = y ) $=
 ( weq weu wtru wal equid bitru eubii euae bitri ) AACZADEADABCAFLEALAGHIA
 BJK $.
 exists2 $p |- ( ( E. x ph /\ E. x -. ph ) -> -. E! x x = x ) $=
 ( vy wex weq weu wal axc16nf nfrd com12 exists1 alex bicomi 3imtr4g con2d
 wn imp ) ABDZAPBDZBBEBFZPRTSRBCEBGZABGZTSPZUARUBUAABABCBHIJBCKUBUCABLMNOQ
 $.
 $}
 ${
 barbara.maj $e |- A. x ( ph -> ps ) $.
 barbara.min $e |- A. x ( ch -> ph ) $.
 barbara $p |- A. x ( ch -> ps ) $=
 ( wi wal alsyl mp2an ) CAGDHABGDHCBGDHFECABDIJ $.
 $}
 ${
 celarent.maj $e |- A. x ( ph -> -. ps ) $.
 celarent.min $e |- A. x ( ch -> ph ) $.
 celarent $p |- A. x ( ch -> -. ps ) $=
 ( wn barbara ) ABGCDEFH $.
 $}
 ${
 darii.maj $e |- A. x ( ph -> ps ) $.
 darii.min $e |- E. x ( ch /\ ph ) $.
 darii $p |- E. x ( ch /\ ps ) $=
 ( wa wi wal wex id anim2d alimi ax-mp exim mp2 ) CAGZCBGZHZDIZQDJRDJABHZD
 ITEUASDUAABCUAKLMNFQRDOP $.
 $( (New usage is discouraged.) $) 
 dariiALT $p |- E. x ( ch /\ ps ) $=
 ( wa wi spi anim2i eximii ) CAGCBGDFABCABHDEIJK $.
 $}
 ${
 ferio.maj $e |- A. x ( ph -> -. ps ) $.
 ferio.min $e |- E. x ( ch /\ ph ) $.
 ferio $p |- E. x ( ch /\ -. ps ) $=
 ( wn darii ) ABGCDEFH $.
 $}
 ${
 barbarilem.min $e |- E. x ph $.
 barbarilem.maj $e |- A. x ( ph -> ps ) $.
 barbarilem $p |- E. x ( ph /\ ps ) $=
 ( wi wal wex wa exintr mp2 ) ABFCGACHABICHEDABCJK $.
 $}
 ${
 barbari.maj $e |- A. x ( ph -> ps ) $.
 barbari.min $e |- A. x ( ch -> ph ) $.
 barbari.e $e |- E. x ch $.
 barbari $p |- E. x ( ch /\ ps ) $=
 ( barbara barbarilem ) CBDGABCDEFHI $.
 $( (New usage is discouraged.) $) 
 barbariALT $p |- E. x ( ch /\ ps ) $=
 ( wa wi barbara spi ancli eximii ) CCBHDGCBCBIDABCDEFJKLM $.
 $}
 ${
 celaront.maj $e |- A. x ( ph -> -. ps ) $.
 celaront.min $e |- A. x ( ch -> ph ) $.
 celaront.e $e |- E. x ch $.
 celaront $p |- E. x ( ch /\ -. ps ) $=
 ( wn barbari ) ABHCDEFGI $.
 $}
 ${
 cesare.maj $e |- A. x ( ph -> -. ps ) $.
 cesare.min $e |- A. x ( ch -> ps ) $.
 cesare $p |- A. x ( ch -> -. ph ) $=
 ( wn wi wal con2 alimi ax-mp celarent ) BACDABGHZDIBAGHZDIENODABJKLFM $.
 $}
 ${
 camestres.maj $e |- A. x ( ph -> ps ) $.
 camestres.min $e |- A. x ( ch -> -. ps ) $.
 camestres $p |- A. x ( ch -> -. ph ) $=
 ( wn wi wal con3 alimi ax-mp celarent ) BGZACDABHZDINAGHZDIEOPDABJKLFM $.
 $}
 ${
 festino.maj $e |- A. x ( ph -> -. ps ) $.
 festino.min $e |- E. x ( ch /\ ps ) $.
 festino $p |- E. x ( ch /\ -. ph ) $=
 ( wa wn wi wal wex con2 anim2d alimi ax-mp exim mp2 ) CBGZCAHZGZIZDJZRDKT
 DKABHIZDJUBEUCUADUCBSCABLMNOFRTDPQ $.
 $( (New usage is discouraged.) $) 
 festinoALT $p |- E. x ( ch /\ -. ph ) $=
 ( wa wn wi spi con2i anim2i eximii ) CBGCAHZGDFBNCABABHIDEJKLM $.
 $}
 ${
 baroco.maj $e |- A. x ( ph -> ps ) $.
 baroco.min $e |- E. x ( ch /\ -. ps ) $.
 baroco $p |- E. x ( ch /\ -. ph ) $=
 ( wn wa wi wal wex con3 anim2d alimi ax-mp exim mp2 ) CBGZHZCAGZHZIZDJZSD
 KUADKABIZDJUCEUDUBDUDRTCABLMNOFSUADPQ $.
 $( (New usage is discouraged.) $) 
 barocoALT $p |- E. x ( ch /\ -. ph ) $=
 ( wn wa wi spi con3i anim2i eximii ) CBGZHCAGZHDFNOCABABIDEJKLM $.
 $}
 ${
 cesaro.maj $e |- A. x ( ph -> -. ps ) $.
 cesaro.min $e |- A. x ( ch -> ps ) $.
 cesaro.e $e |- E. x ch $.
 cesaro $p |- E. x ( ch /\ -. ph ) $=
 ( wn cesare barbarilem ) CAHDGABCDEFIJ $.
 $}
 ${
 camestros.maj $e |- A. x ( ph -> ps ) $.
 camestros.min $e |- A. x ( ch -> -. ps ) $.
 camestros.e $e |- E. x ch $.
 camestros $p |- E. x ( ch /\ -. ph ) $=
 ( wn camestres barbarilem ) CAHDGABCDEFIJ $.
 $}
 ${
 datisi.maj $e |- A. x ( ph -> ps ) $.
 datisi.min $e |- E. x ( ph /\ ch ) $.
 datisi $p |- E. x ( ch /\ ps ) $=
 ( wa wex exancom mpbi darii ) ABCDEACGDHCAGDHFACDIJK $.
 $}
 ${
 disamis.maj $e |- E. x ( ph /\ ps ) $.
 disamis.min $e |- A. x ( ph -> ch ) $.
 disamis $p |- E. x ( ch /\ ps ) $=
 ( wa wex datisi exancom mpbi ) BCGDHCBGDHACBDFEIBCDJK $.
 $}
 ${
 ferison.maj $e |- A. x ( ph -> -. ps ) $.
 ferison.min $e |- E. x ( ph /\ ch ) $.
 ferison $p |- E. x ( ch /\ -. ps ) $=
 ( wn datisi ) ABGCDEFH $.
 $}
 ${
 bocardo.maj $e |- E. x ( ph /\ -. ps ) $.
 bocardo.min $e |- A. x ( ph -> ch ) $.
 bocardo $p |- E. x ( ch /\ -. ps ) $=
 ( wn disamis ) ABGCDEFH $.
 $}
 ${
 darapti.maj $e |- A. x ( ph -> ps ) $.
 darapti.min $e |- A. x ( ph -> ch ) $.
 darapti.e $e |- E. x ph $.
 darapti $p |- E. x ( ch /\ ps ) $=
 ( wa wi wal wex id alanimi mp2an pm3.43 alimi ax-mp exim mp2 ) ACBHZIZDJZ
 ADKTDKACIZABIZHZDJZUBUCDJUDDJUFFEUCUDUEDUELMNUEUADACBOPQGATDRS $.
 $( (New usage is discouraged.) $) 
 daraptiALT $p |- E. x ( ch /\ ps ) $=
 ( wa wi spi jca eximii ) ACBHDGACBACIDFJABIDEJKL $.
 $}
 ${
 felapton.maj $e |- A. x ( ph -> -. ps ) $.
 felapton.min $e |- A. x ( ph -> ch ) $.
 felapton.e $e |- E. x ph $.
 felapton $p |- E. x ( ch /\ -. ps ) $=
 ( wn darapti ) ABHCDEFGI $.
 $}
 ${
 calemes.maj $e |- A. x ( ph -> ps ) $.
 calemes.min $e |- A. x ( ps -> -. ch ) $.
 calemes $p |- A. x ( ch -> -. ph ) $=
 ( wn wi wal con2 alimi ax-mp camestres ) ABCDEBCGHZDICBGHZDIFNODBCJKLM $.
 $}
 ${
 dimatis.maj $e |- E. x ( ph /\ ps ) $.
 dimatis.min $e |- A. x ( ps -> ch ) $.
 dimatis $p |- E. x ( ch /\ ph ) $=
 ( wa wex darii exancom mpbi ) ACGDHCAGDHBCADFEIACDJK $.
 $}
 ${
 fresison.maj $e |- A. x ( ph -> -. ps ) $.
 fresison.min $e |- E. x ( ps /\ ch ) $.
 fresison $p |- E. x ( ch /\ -. ph ) $=
 ( wa wex exancom mpbi festino ) ABCDEBCGDHCBGDHFBCDIJK $.
 $}
 ${
 calemos.maj $e |- A. x ( ph -> ps ) $.
 calemos.min $e |- A. x ( ps -> -. ch ) $.
 calemos.e $e |- E. x ch $.
 calemos $p |- E. x ( ch /\ -. ph ) $=
 ( wn calemes barbarilem ) CAHDGABCDEFIJ $.
 $}
 ${
 fesapo.maj $e |- A. x ( ph -> -. ps ) $.
 fesapo.min $e |- A. x ( ps -> ch ) $.
 fesapo.e $e |- E. x ps $.
 fesapo $p |- E. x ( ch /\ -. ph ) $=
 ( wn wi wal con2 alimi ax-mp felapton ) BACDABHIZDJBAHIZDJEOPDABKLMFGN $.
 $}
 ${
 bamalip.maj $e |- A. x ( ph -> ps ) $.
 bamalip.min $e |- A. x ( ps -> ch ) $.
 bamalip.e $e |- E. x ph $.
 bamalip $p |- E. x ( ch /\ ph ) $=
 ( wa wex barbari exancom mpbi ) ACHDICAHDIBCADFEGJACDKL $.
 $}
 $( (New usage is discouraged.) $) 
 $( (New usage is discouraged.) $) 
 axia1 $p |- ( ( ph /\ ps ) -> ph ) $=
 ( simpl ) ABC $.
 $( (New usage is discouraged.) $) 
 axia2 $p |- ( ( ph /\ ps ) -> ps ) $=
 ( simpr ) ABC $.
 $( (New usage is discouraged.) $) 
 axia3 $p |- ( ph -> ( ps -> ( ph /\ ps ) ) ) $=
 ( pm3.2 ) ABC $.
 $( (New usage is discouraged.) $) 
 axin1 $p |- ( ( ph -> -. ph ) -> -. ph ) $=
 ( pm2.01 ) AB $.
 $( (New usage is discouraged.) $) 
 axin2 $p |- ( -. ph -> ( ph -> ps ) ) $=
 ( pm2.21 ) ABC $.
 $( (New usage is discouraged.) $) 
 axio $p |- ( ( ( ph \/ ch ) -> ps ) <->
 ( ( ph -> ps ) /\ ( ch -> ps ) ) ) $=
 ( jaob ) ABCD $.
 $( (New usage is discouraged.) $) 
 axi4 $p |- ( A. x ph -> ph ) $=
 ( sp ) ABC $.
 axi5r $p |- ( ( A. x ph -> A. x ps ) -> A. x ( A. x ph -> ps ) ) $=
 ( wal wi hba1 hbim sp imim2i alrimih ) ACDZBCDZEKBECKLCACFBCFGLBKBCHIJ $.
 $( (New usage is discouraged.) $) 
 axial $p |- ( A. x ph -> A. x A. x ph ) $=
 ( hba1 ) ABC $.
 $( (New usage is discouraged.) $) 
 axie1 $p |- ( E. x ph -> A. x E. x ph ) $=
 ( hbe1 ) ABC $.
 axie2 $p |- ( A. x ( ps -> A. x ps ) ->
 ( A. x ( ph -> ps ) <-> ( E. x ph -> ps ) ) ) $=
 ( wal wi wnf wex wb nf5 19.23t sylbir ) BBCDECDBCFABECDACGBEHBCIABCJK $.
 $( (New usage is discouraged.) $) 
 axi9 $p |- E. x x = y $=
 ( ax6e ) ABC $.
 $( (New usage is discouraged.) $) 
 axi10 $p |- ( A. x x = y -> A. y y = x ) $=
 ( axc11n ) ABC $.
 $( (New usage is discouraged.) $) 
 axi12 $p |- ( A. z z = x \/ ( A. z z = y \/
 A. z ( x = y -> A. z x = y ) ) ) $=
 ( weq wal wo wi nfa1 nfor 19.32 wn axc9 orrd orri orass mpbir mpgbi mpbi )
 CADZCEZCBDZCEZFZABDZUDCEGZCEZFZTUBUFFFUCUEFZUGCUCUECTUBCSCHUACHIJUHTUBUEFZF
 TUITKUBUEABCLMNTUBUEOPQTUBUFOR $.
 $( (New usage is discouraged.) $) 
 axbnd $p |- ( A. z z = x \/ ( A. z z = y \/
 A. x A. z ( x = y -> A. z x = y ) ) ) $=
 ( weq wal wo wi nfae nfor 19.32 orass bitri axi12 mpbir mpgbi ) CADCEZCBDCE
 ZFZABDZSCEGCEZFZPQTAEZFFZAUAAERUBFUCRTAPQACAAHCBAHIJPQUBKLUAPQTFFABCMPQTKNO
 $.
