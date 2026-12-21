const raw=`
#Положение на кушетке|Posições na marquesa|Сравни de costas и de barriga para baixo. После Pode глагол остаётся в инфинитиве.
p0|Deite-se de *costas.|Ложитесь на спину.|Decúbito dorsal
p1|Deite-se de barriga para *baixo.|Ложитесь на живот.|Decúbito ventral
p2|Vire-se de *lado.|Повернитесь на бок.|Decúbito lateral
p3|Sente-se na borda da *marquesa.|Сядьте на край кушетки.|A borda — край
p4|Dobre os *joelhos.|Согните колени.|Flexão dos joelhos
p5|Estique as *pernas.|Выпрямите ноги.|Extensão dos joelhos
p0|Coloque os braços ao *longo do corpo.|Положите руки вдоль тела.|Ao longo de — вдоль
p1|Pode deitar-se de *barriga para baixo?|Можете лечь на живот?|Pode deitar-se? — вежливая просьба
p2|Apoie a cabeça na *almofada.|Положите голову на подушку.|Apoiar — опереть
p4|Mantenha os *pés apoiados na marquesa.|Оставьте стопы на кушетке.|Um pé → dois pés
p0|Chegue-se um pouco mais para *cima.|Подвиньтесь немного выше по кушетке.|Chegar-se — подвинуться
p0|Chegue-se um pouco mais para *baixo.|Подвиньтесь немного ниже по кушетке.|Mais para baixo — ниже
#Смена положения|Mudar de posição|Sente-se — сядьте. Levante-se — встаньте. Частица se указывает на действие самого пациента.
s0|Fique de *pé.|Оставайтесь стоять.|De pé — стоя
s1|Ponha-se de *joelhos.|Встаньте на колени.|Posição de joelhos
s2|Ponha-se de *gatas.|Встаньте на четвереньки.|Posição de quatro apoios
s3|Sente-se na *cadeira.|Сядьте на стул.|A cadeira — стул
s4|Levante-se *devagar.|Медленно встаньте.|Levantar-se — вставать
s5|Dobre ligeiramente os *joelhos.|Слегка согните колени стоя.|Ligeiramente — слегка
s6|Fique apoiado num só *pé.|Встаньте на одну ногу.|Apoio unipodal
s9|Cruze os braços sobre o *peito.|Скрестите руки на груди.|Cruzar — скрестить
s10|Ponha as mãos atrás da *cabeça.|Заведите кисти за голову.|Atrás de — за
s11|Coloque as mãos nas *ancas.|Поставьте руки на пояс.|A anca — область тазобедренного сустава
p2|Vire-se para o *outro lado.|Повернитесь на другой бок.|Outro lado — другая сторона
s4|Consegue levantar-se sem *ajuda?|Вы можете встать без помощи?|Sem ajuda — самостоятельно
#Анатомические направления|Direções anatómicas|Стороны определяют относительно пациента. На конечности proximal ближе к туловищу, distal дальше. Medial ближе к средней линии тела.
knee|A face *anterior do joelho.|Передняя поверхность колена.|À frente — спереди
!knee|A face *posterior do joelho.|Задняя поверхность колена.|Atrás — сзади
inner|A face *medial do joelho.|Внутренняя сторона колена.|Do lado de dentro
outer|A face *lateral do joelho.|Наружная сторона колена.|Do lado de fora
upper|Mais *proximal, perto do ombro.|Проксимальнее, ближе к плечевому суставу.|Вдоль руки к туловищу
wrist|Mais *distal, perto da mão.|Дистальнее, ближе к кисти.|Вдоль руки от туловища
chest|A parte *superior do tronco.|Верхняя часть туловища.|Em cima — вверху
belly|A parte *inferior do tronco.|Нижняя часть туловища.|Em baixo — внизу
shoulder|O ombro *direito.|Правое плечо пациента.|Direito — правый
left|O ombro *esquerdo.|Левое плечо пациента.|Esquerdo — левый
skin|Uma dor *superficial.|Поверхностная боль.|À superfície — на поверхности
deep|Uma dor *profunda.|Глубокая боль.|Em profundidade — в глубине
#Части тела|Partes do corpo|С существительными учи артикль. Для частей тела часто используют o или a без притяжательного местоимения.
head|A *cabeça.|Голова.|Cabeça — женский род
neck|O *pescoço.|Шея.|Região cervical
shoulder|O *ombro.|Плечо у сустава.|O braço — рука
elbow|O *cotovelo.|Локоть.|Dobre o cotovelo.
wrist|O *punho.|Запястье.|O pulso — также пульс
hand|A *mão.|Кисть.|Множественное число — as mãos
!back|As *costas.|Спина.|Во множественном числе
hip|A *anca.|Область тазобедренного сустава.|В Португалии обычно anca
thigh|A *coxa.|Бедро от таза до колена.|A parte da frente da coxa
knee|O *joelho.|Колено.|Os joelhos — колени
ankle|O *tornozelo.|Голеностоп.|Articulação tibiotársica
foot|O *pé.|Стопа.|Os pés — стопы
#Голова и шея|Cabeça e pescoço|Rodar — поворачивать, inclinar — наклонять. Подсказка для наклона — ухо движется к плечу.
m0|Baixe o *queixo.|Опустите подбородок.|Flexão cervical
m1|Olhe para *cima.|Посмотрите вверх.|Cima — верх
m2|Vire a cabeça para a *esquerda.|Поверните голову влево.|Rotação à esquerda
m2x|Vire a cabeça para a *direita.|Поверните голову вправо.|Rotação à direita
neck.dl|Aproxime a orelha *direita do ombro direito.|Приблизьте правое ухо к правому плечу.|Inclinação lateral direita
neck.dr|Incline a cabeça para a *esquerda.|Наклоните голову влево.|Inclinação lateral esquerda
head|Olhe em *frente.|Смотрите прямо.|Em frente — прямо перед собой
!neck|Sente tensão na *nuca?|Чувствуете напряжение в задней части шеи?|A nuca — затылочная область
neck|Mantenha o pescoço *direito.|Держите шею прямо.|Direito здесь означает «прямой»
head|Volte ao *centro.|Вернитесь в центральное положение.|Posição neutra
neck|Dói-lhe ao *virar a cabeça?|Больно поворачивать голову?|Ao virar — при повороте
m0|Olhe para o *chão.|Посмотрите на пол.|O chão — пол
#Плечевой сустав|Movimentos do ombro|Для движений в сторону используй afastar и aproximar. Для вращения — rodar. Para dentro и para fora образуют пару.
m3|Levante o braço pela *frente.|Поднимите руку перед собой.|Flexão do ombro
m4|Leve o braço para *trás.|Отведите руку назад.|Extensão do ombro
m5|Afaste o braço do *corpo.|Отведите руку в сторону от туловища.|Abdução
upper.r|Aproxime o *braço do corpo.|Приведите руку к туловищу.|Adução
shoulder.in|Rode o braço para *dentro.|Поверните руку внутрь.|Rotação interna
shoulder.out|Rode o braço para *fora.|Поверните руку наружу.|Rotação externa
shoulder.v|Baixe o *braço devagar.|Медленно опустите руку.|Baixar — опустить
m3|Levante o braço até à altura do *ombro.|Поднимите руку до уровня плеча.|Até à altura de — до уровня
s10|Consegue levar as mãos à *nuca?|Можете завести руки за затылок?|Consegue? — получается?
!lumbar|Coloque a mão atrás das *costas.|Заведите руку за спину.|Atrás das costas — за спиной
m5|Abra os braços em *cruz.|Разведите руки в стороны на уровне плеч.|Em cruz — в форме креста
shoulder|Até onde consegue levantar o *braço?|До какой высоты можете поднять руку?|Até onde — до какого предела
#Лопатки|Omoplatas|A omoplata и a escápula — лопатка. Для пациента удобнее описать движение плеч или лопаток простыми глаголами.
!shoulder.u|Suba os *ombros.|Поднимите плечи.|Elevação
!shoulder.v|Baixe os ombros *devagar.|Медленно опустите плечи.|Depressão escapular
!blade.t|Junte as *omoplatas.|Сведите лопатки.|Retração escapular
!blade.a|Afaste as omoplatas uma da *outra.|Разведите лопатки.|Protração escapular
!blade|Sente dor entre as *omoplatas?|Болит между лопатками?|Entre — между
!blade.v|Leve as omoplatas para *baixo.|Направьте лопатки вниз.|Para baixo — вниз
!trap|Relaxe os *ombros.|Расслабьте плечи.|Relaxar — расслабить
!blade|Mantenha esta *posição.|Удерживайте положение лопаток.|Manter — удерживать
!shoulder|Não encolha os *ombros.|Не пожимайте плечами.|Encolher os ombros
!blade|Consegue mexer a omoplata *direita?|Можете подвигать правой лопаткой?|Mexer — двигать
!lscap|A omoplata *esquerda.|Левая лопатка.|Вид со спины
!trap|Sente *tensão junto ao pescoço?|Есть напряжение у основания шеи?|Junto a — возле
#Локоть и предплечье|Cotovelo e antebraço|При согнутом локте supinação поворачивает ладонь вверх, pronação — вниз.
elbow.u|Dobre o *cotovelo.|Согните локоть.|Flexão do cotovelo
elbow.v|Estique o *cotovelo.|Разогните локоть.|Extensão do cotovelo
fore.in|Vire a palma da mão para *baixo.|Поверните ладонь вниз.|Pronação
fore.out|Vire a palma da mão para *cima.|Поверните ладонь вверх.|Supinação
fore|Apoie o *antebraço na mesa.|Положите предплечье на стол.|O antebraço — предплечье
elbow.r|Mantenha o cotovelo junto ao *corpo.|Держите локоть у туловища.|Junto a — рядом с
elbow|Dobre o cotovelo a noventa *graus.|Согните локоть под углом 90 градусов.|Um ângulo reto — прямой угол
elbow.l|Afaste um pouco o *cotovelo.|Слегка отведите локоть в сторону.|Um pouco — немного
fore|Sente dor no *antebraço?|Болит предплечье?|No = em + o
hand.u|Leve a mão até ao *ombro.|Поднесите кисть к плечу.|Até ao — до
c7|Deixe-me *guiar o movimento.|Позвольте мне направлять движение.|Deixe-me — позвольте мне
elbow|Mantenha o cotovelo *dobrado.|Оставьте локоть согнутым.|Dobrado — согнутый
#Кисть и пальцы|Mão e dedos|O punho может означать запястье или кулак. Fechar a mão — сжать кисть в кулак.
palm|Abra a *mão.|Раскройте ладонь.|Abrir — открыть
fist|Feche a *mão.|Сожмите кисть в кулак.|Fechar — закрыть
digits.a|Afaste os *dedos.|Разведите пальцы.|Abdução dos dedos
digits.t|Junte os *dedos.|Сведите пальцы.|Adução dos dedos
thumb|Mexa o *polegar.|Подвигайте большим пальцем кисти.|O polegar
index|Estique o dedo *indicador.|Выпрямите указательный палец.|O indicador
little|Dobre o dedo *mínimo.|Согните мизинец.|O mindinho — разговорный вариант
palm|Vire a *palma da mão para mim.|Поверните ладонь ко мне.|Para mim — ко мне
wrist|Dobre o *punho para a frente.|Согните кисть вперёд.|Flexão do punho
thumb|Toque com o polegar na ponta do *indicador.|Коснитесь большим пальцем кончика указательного.|Oposição do polegar
digits|Consegue mexer todos os *dedos?|Можете пошевелить всеми пальцами руки?|Todos os — все
fist|Aperte a minha *mão.|Сожмите мою руку.|Apertar — сжать
#Позвоночник|Coluna vertebral|O tronco — туловище, a coluna — позвоночник. Поясницу пациент может назвать fundo das costas.
m6|Incline o tronco para a *frente.|Наклоните туловище вперёд.|Flexão do tronco
!back.u|Endireite as *costas.|Выпрямите спину.|Endireitar — выпрямлять
m7|Incline o tronco para a *direita.|Наклоните корпус вправо.|Inclinação lateral direita
m7x|Incline o tronco para a *esquerda.|Наклоните корпус влево.|Inclinação lateral esquerda
m8x|Rode o *tronco para a direita.|Поверните корпус вправо.|Rotação do tronco
m8|Rode o tronco para a *esquerda.|Поверните корпус влево.|Rotação à esquerda
!back|Arredonde as *costas.|Округлите спину.|Arredondar — округлять
!lumbar|Dói-lhe no fundo das *costas?|Болит внизу спины?|Região lombar
!neck|A região *cervical.|Шейный отдел.|Coluna cervical
!back|A região *torácica.|Грудной отдел.|Coluna torácica
!lumbar|A coluna *lombar.|Поясничный отдел позвоночника.|Lombar — поясничный
s3|Sente-se com as costas *direitas.|Сядьте с прямой спиной.|Direitas согласуется с costas
#Таз|Bacia|A bacia — таз как целое. Anca — область соединения бедра с тазом. Не путай с coxa.
pelvis|Mantenha a *bacia imóvel.|Удерживайте таз неподвижно.|Imóvel — неподвижный
pelvis.u|Levante a *bacia.|Приподнимите таз.|Elevação da bacia
pelvis.v|Baixe a bacia *lentamente.|Медленно опустите таз.|Lentamente — медленно
pelvis.l|Desloque a bacia para a *direita.|Сместите таз вправо.|Deslocar — сместить
pelvis.r|Desloque a bacia para a *esquerda.|Сместите таз влево.|Deslocamento lateral
pelvis|Incline a bacia para a *frente.|Наклоните таз вперёд.|Anteversão da bacia
!pelvis|Incline a bacia para *trás.|Наклоните таз назад.|Retroversão da bacia
!glute|Contraia os *glúteos.|Напрягите ягодицы.|Contração dos glúteos
!lumbar|Encoste a zona lombar à *marquesa.|Прижмите поясницу к кушетке.|Encostar — прислонить
pelvis|Volte à posição *neutra.|Верните таз в нейтральное положение.|Neutra согласуется с posição
!pelvis|Sente dor na zona do *sacro?|Болит в области крестца?|O sacro — крестец
pelvis|Não deixe a bacia *rodar.|Не давайте тазу поворачиваться.|Não deixe — не позволяйте
#Тазобедренный сустав|Anca|Для пациента покажи направление ногой. Для коллеги используй название движения в суставе.
m9|Leve o joelho em direção ao *peito.|Подведите колено к груди.|Flexão da anca
m10|Leve a perna para *trás.|Отведите ногу назад.|Extensão da anca
m11|Afaste a perna para o *lado.|Отведите ногу в сторону.|Abdução da anca
thigh.r|Volte a juntar as *pernas.|Снова сведите ноги.|Adução da anca
hip.in|Rode a coxa para *dentro.|Поверните бедро внутрь.|Rotação interna da anca
hip.out|Rode a coxa para *fora.|Поверните бедро наружу.|Rotação externa da anca
groin|Sente dor na *virilha?|Чувствуете боль в паху?|A virilha — пах
hip|Dói-lhe do lado de fora da *anca?|Болит с наружной стороны у тазобедренного сустава?|Face lateral da anca
thigh.u|Levante a perna sem dobrar o *joelho.|Поднимите прямую ногу, не сгибая колена.|Sem + инфинитив
thigh.v|Pouse a perna na *marquesa.|Опустите ногу на кушетку.|Pousar — положить
hip|A articulação da *anca.|Тазобедренный сустав.|Articulação coxofemoral
m9|Dobre a *anca e o joelho.|Согните ногу в тазобедренном и коленном суставах.|Flexão da anca e do joelho
#Колено|Joelho|Dobre и estique — противоположные команды. Если нужно уточнить место боли, предложи показать его одним пальцем.
p4|Dobre o joelho *direito.|Согните правое колено.|Flexão do joelho
p5|Estique a perna *esquerda.|Выпрямите левую ногу.|Extensão do joelho
knee|Aponte para a *rótula.|Покажите на коленную чашечку.|A patela — другое название
!knee|Dói-lhe atrás do *joelho?|Болит под коленом сзади?|Região poplítea
inner|A dor é do lado de *dentro?|Боль с внутренней стороны колена?|Face medial
outer|A dor é do lado de *fora?|Боль с наружной стороны колена?|Face lateral
c11|Dói-lhe ao *subir as escadas?|Болит, когда поднимаетесь по лестнице?|Ao + инфинитив — при действии
s5|Consegue *agachar-se?|Можете присесть на корточки?|Agachamento — приседание
knee|Sente que o joelho *falha?|Чувствуете, что колено подкашивается?|Falhar — подводить
c3|Sente o joelho *preso?|Есть ощущение скованности в колене?|Preso — словно зажато
knee|O joelho está *inchado?|Колено опухло?|O inchaço — отёк
knee|Ouve algum *estalido?|Слышите щелчок в колене?|Um estalido — щелчок
#Голеностоп и стопа|Tornozelo e pé|Dedos do pé — пальцы стопы. Попроси потянуть стопу на себя и запомни противоположную команду.
foot.u|Puxe a ponta do pé para *si.|Потяните носок на себя.|Dorsiflexão
foot.v|Aponte a ponta do pé para *baixo.|Направьте носок вниз.|Flexão plantar
foot.in|Vire a planta do pé para *dentro.|Поверните подошву внутрь.|Inversão
foot.out|Vire a planta do pé para *fora.|Поверните подошву наружу.|Eversão
s7|Ponha-se em bicos de *pés.|Встаньте на носки.|Em bicos de pés
s8|Apoie-se nos *calcanhares.|Перенесите опору на пятки.|O calcanhar — пятка
foot|Mexa os dedos do *pé.|Пошевелите пальцами стопы.|Mexer — двигать
ankle.out|Faça círculos com o *pé.|Опишите стопой круги.|Movimento circular
!heel|Dói-lhe no *calcanhar?|Болит пятка?|No calcanhar — в пятке
!calf|Sente tensão na barriga da *perna?|Чувствуете напряжение в икре?|A barriga da perna — икра
ankle|Já torceu o *tornozelo?|Вы раньше подворачивали голеностоп?|Torcer — подвернуть
foot|Dói-lhe na planta do *pé?|Болит подошва?|A planta do pé — подошва
#Мышцы верхней части тела|Músculos do tronco e do braço|Сначала назови мышцу, затем покажи её область. Схема указывает ориентир на поверхности тела.
!trap|O *trapézio.|Трапециевидная мышца.|Parte superior das costas
shoulder|O *deltoide.|Дельтовидная мышца.|Contorno do ombro
pec|O grande *peitoral.|Большая грудная мышца.|Parte da frente do peito
upper|O *bíceps braquial.|Двуглавая мышца плеча.|Parte da frente do braço
!upper|O *tríceps braquial.|Трёхглавая мышца плеча.|Parte de trás do braço
!lat|O grande *dorsal.|Широчайшая мышца спины.|Região lateral das costas
!rhom|Os *romboides.|Ромбовидные мышцы.|Entre a coluna e a omoplata
belly|O reto do *abdómen.|Прямая мышца живота.|Parede abdominal anterior
rib|O serrátil *anterior.|Передняя зубчатая мышца.|Ao lado das costelas
!lumbar|Os músculos *lombares.|Поясничные мышцы.|Fundo das costas
fore|Os *flexores do punho.|Сгибатели запястья.|Face anterior do antebraço
!fore|Os *extensores do punho.|Разгибатели запястья.|Face posterior do antebraço
#Мышцы нижней части тела|Músculos do membro inferior|Различай coxa — бедро и perna — голень в анатомическом описании. В разговоре perna может означать всю ногу.
!glute|O grande *glúteo.|Большая ягодичная мышца.|Região glútea
!glat|O médio *glúteo.|Средняя ягодичная мышца.|Parte superior e lateral da anca
thigh|O *quadricípite femoral.|Четырёхглавая мышца бедра.|Parte da frente da coxa
!thigh|Os *isquiotibiais.|Задняя группа мышц бедра.|Parte de trás da coxa
adductor|Os *adutores da coxa.|Приводящие мышцы бедра.|Parte interna da coxa
hip|Os *abdutores da anca.|Отводящие мышцы бедра.|Afastam a coxa do centro
!calf|O *gastrocnémio.|Икроножная мышца.|Parte superficial da barriga da perna
!soleus|O *sóleo.|Камбаловидная мышца.|Por baixo do gastrocnémio
shin|O tibial *anterior.|Передняя большеберцовая мышца.|À frente da perna
groin|Os *flexores da anca.|Сгибатели бедра.|À frente da anca
!calf|Os músculos da *barriga da perna.|Мышцы икры.|Общее разговорное обозначение
!thigh|Os *flexores do joelho.|Сгибатели колена.|Группа мышц, сгибающих колено
#Кости и мягкие ткани|Ossos e tecidos|Osso — кость, tendão — сухожилие, ligamento — связка. Схемы показывают область, без детализации глубины.
clav|A *clavícula.|Ключица.|Entre o esterno e o ombro
!blade|A *omoplata.|Лопатка.|Também se diz escápula
upper|O *úmero.|Плечевая кость.|Osso do braço
thigh|O *fémur.|Бедренная кость.|Osso da coxa
shin|A *tíbia.|Большеберцовая кость.|Osso medial da perna
fib|O *perónio.|Малоберцовая кость.|Também se diz fíbula
!achilles|O tendão de *Aquiles.|Ахиллово сухожилие.|Atrás do tornozelo
below|O tendão *rotuliano.|Сухожилие надколенника.|Logo abaixo da rótula
inner|O ligamento colateral *medial do joelho.|Внутренняя боковая связка колена.|Ligamento — связка
knee|A cartilagem *articular.|Суставной хрящ.|A articulação — сустав
rib|As *costelas.|Рёбра.|Uma costela — одно ребро
!back|As *vértebras.|Позвонки.|Uma vértebra — один позвонок
#Как описать боль|Descrever a dor|Dói-me — у меня болит. Dói-lhe? — у вас болит? Во множественном числе используй doem.
c3|Onde é que lhe *dói?|Где у вас болит?|Вопрос специалиста
c3|Dói-me o joelho *direito.|У меня болит правое колено.|Ответ пациента
p5|Doem-me as duas *pernas.|У меня болят обе ноги.|Doem согласуется с pernas
c5|A dor *irradia para a perna?|Боль отдаёт в ногу?|Irradiar — отдавать
c4|É uma dor *constante?|Боль постоянная?|Constante или intermitente
c3|Sinto uma *pontada.|Чувствую резкий укол боли.|Uma pontada — колющая боль
hand|Sente *formigueiro na mão?|Кисть покалывает?|Formigueiro — покалывание
foot|Sinto o pé *dormente.|У меня онемела стопа.|Dormência — онемение
!back|Sente *ardor nas costas?|Чувствуете жжение в спине?|Ardor — жжение
c1|De zero a dez, que nota dá à *dor?|Как бы вы оценили боль от нуля до десяти?|Zero — без боли, dez — максимальная
c6|A dor é *suportável?|Боль терпимая?|Suportável — терпимый
c8|Está a doer *mais.|Сейчас болит сильнее.|Ответ пациента
#Начало приёма|Primeira conversa|В Португалии удобно обращаться без você. Используй Pode…? и Consegue…? для вежливой просьбы и уточнения возможностей.
c0|Bom dia, sou *estagiário.|Добрый день, я стажёр.|Estagiária — стажёрка
c0|Como prefere que lhe *chame?|Как к вам обращаться?|Chamar — называть
c1|O que o traz cá *hoje?|Что привело вас сегодня? К мужчине.|К женщине — O que a traz cá hoje?
c2|Há quanto *tempo sente esta dor?|Как давно вы чувствуете эту боль?|Há quanto tempo? — как давно?
c2|Quando é que *começou?|Когда это началось?|Começar — начинаться
c1|Foi depois de uma *queda?|Это произошло после падения?|Cair — упасть
c1|O que *agrava a dor?|Что усиливает боль?|Agravar — усугублять
c1|O que *alivia a dor?|Что облегчает боль?|Aliviar — облегчать
c2|Já foi *operado ao joelho?|Вам уже делали операцию на колене? К мужчине.|К женщине — operada
c1|Está a tomar algum *medicamento?|Вы принимаете какие-либо лекарства?|Estar a + инфинитив
c1|Tem alguma *alergia?|У вас есть аллергия?|Alguma — какая-либо
c0|Posso acompanhar a *sessão?|Могу я присутствовать на сеансе?|Posso — можно мне?
#Контакт и давление|Toque e pressão|Перед прикосновением спроси разрешение. При ответе пациента различай menos pressão и pare.
c6|Posso *tocar aqui?|Можно здесь прикоснуться?|Tocar — касаться
c6|Posso *palpar esta zona?|Можно прощупать эту область?|Palpar — пальпировать
c6|Dói-lhe quando *carrego aqui?|Вам больно, когда я здесь надавливаю?|Carregar — здесь надавливать
c6|Estou a fazer demasiada *pressão?|Я не слишком сильно надавливаю?|Demasiada согласуется с pressão
c6|Quer que faça *menos pressão?|Хотите, чтобы я давил слабее?|Menos — меньше
c7|Está bem *assim?|Так нормально?|Assim — так
c8|Quer que *pare?|Хотите, чтобы я остановился?|Parar — остановиться
c8|Pare, por *favor.|Остановитесь, пожалуйста.|Просьба пациента
c6|Um pouco mais *leve, por favor.|Чуть мягче, пожалуйста.|Ответ пациента
c8|Avise-me se sentir *dor.|Скажите мне, если почувствуете боль.|Avisar — предупредить
c7|Posso mexer-lhe o *braço?|Можно я подвигаю вашу руку?|Mexer-lhe o braço — двигать вашу руку
c6|Esta zona está muito *sensível?|Этот участок очень чувствительный?|Sensível — чувствительный
#Напряжение и дыхание|Contrair e relaxar|Прямая команда — Relaxe. Мягкое приглашение — Tente relaxar. В отрицании местоимение идёт перед глаголом.
c6|Tente *relaxar.|Попробуйте расслабиться.|Tentar — пробовать
c7|Não precisa de fazer *força.|Не нужно напрягаться.|Precisar de — нуждаться
upper|Contraia o *músculo.|Напрягите мышцу.|Contrair — сокращать
c7|Faça força contra a minha *mão.|Надавите на мою руку.|Contra — против
c7|Não me deixe *dobrar o seu braço.|Не дайте мне согнуть вашу руку.|Não me deixe… — не позволяйте мне…
c9|Inspire pelo *nariz.|Вдохните через нос.|Inspiração — вдох
c9|Expire pela *boca.|Выдохните через рот.|Expiração — выдох
c9|Não prenda a *respiração.|Не задерживайте дыхание.|Prender — задерживать
c9|Respire *normalmente.|Дышите как обычно.|Respirar — дышать
c6|Deixe o braço *solto.|Расслабьте руку полностью.|Solto — свободный, ненапряжённый
c7|Agora pode *relaxar.|Теперь можете расслабиться.|Agora — сейчас
c9|Respire *fundo.|Дышите глубоко.|Fundo — глубоко
#Во время упражнений|Orientar o exercício|Повтори числа вслух вместе с существительным. Это примеры речи, нагрузку задаёт физиотерапевт.
s5|Faça duas *séries.|Сделайте два подхода.|Uma série — один подход
o9|Faça dez *repetições.|Сделайте десять повторений.|Uma repetição — повторение
s6|Mantenha a posição durante cinco *segundos.|Сохраняйте положение пять секунд.|Durante — в течение
s3|Descanse um *minuto.|Отдохните минуту.|Descansar — отдыхать
s5|Repita o *movimento.|Повторите движение.|Repetir — повторять
s6|Agora do *outro lado.|Теперь с другой стороны.|Outro — другой
s0|Volte à posição *inicial.|Вернитесь в исходное положение.|Voltar a — вернуться к
o8|Segure a banda *elástica.|Возьмите эластичную ленту.|Segurar — держать
o10|Olhe para o *espelho.|Посмотрите в зеркало.|O espelho — зеркало
s5|Faça o movimento mais *devagar.|Выполняйте движение медленнее.|Mais devagar — медленнее
c8|Não *force.|Не делайте через силу.|Forçar — форсировать
c0|Muito bem, pode *descansar.|Отлично, можете отдохнуть.|Поддержка пациента
#Ходьба и равновесие|Marcha e equilíbrio|A marcha — ходьба. O apoio — опора. Примеры учат понимать речь, разрешённую нагрузку определяет специалист.
c10|Precisa de *ajuda para andar?|Вам нужна помощь при ходьбе?|Andar — ходить
c10|Dê um *passo em frente.|Сделайте шаг вперёд.|Dar um passo — сделать шаг
c10|Dê um passo *atrás.|Сделайте шаг назад.|Atrás — назад
s6|Consegue manter o *equilíbrio?|Получается удерживать равновесие?|Equilíbrio — равновесие
c11|Segure-se ao *corrimão.|Держитесь за перила.|Segurar-se a — держаться за
c11|Consegue *descer as escadas?|Получается спускаться по лестнице?|Descer — спускаться
o3|Costuma usar *canadianas?|Вы обычно пользуетесь локтевыми костылями?|Costumar — обычно делать
o4|Usa um *andarilho em casa?|Вы пользуетесь ходунками дома?|Em casa — дома
s0|Distribua o peso pelos dois *pés.|Распределите вес на обе стопы.|O peso — вес
c10|Sente-se *seguro a andar?|Уверенно ли вы себя чувствуете при ходьбе? К мужчине.|К женщине — segura
c8|Sente *tonturas?|У вас кружится голова?|Tonturas — головокружение
s3|Quer sentar-se um *pouco?|Хотите немного посидеть?|Quer…? — хотите?
#Оборудование|Material de fisioterapia|Учи предмет вместе с артиклем. Затем представь, что просишь коллегу принести его — Pode trazer…?
o0|A *marquesa.|Процедурная кушетка.|Deite-se na marquesa.
o1|A *cama articulada.|Регулируемая больничная кровать.|A cama — кровать
o2|A cadeira de *rodas.|Кресло-коляска.|As rodas — колёса
o3|As *canadianas.|Локтевые костыли.|Uma canadiana — один костыль
o4|O *andarilho.|Ходунки.|Andar — ходить
o5|A *bengala.|Трость.|Apoio para andar
o6|A *almofada.|Подушка.|Ponha a cabeça na almofada.
o7|O *rolo de espuma.|Поролоновый валик.|A espuma — пена
o8|A banda *elástica.|Эластичная лента.|Também se diz o elástico
o9|Os *halteres.|Гантели.|Um haltere — одна гантель
o10|O *espelho.|Зеркало.|Olhe para o espelho.
o11|A plataforma de *step.|Степ-платформа.|Um degrau — ступенька
#Приём от начала до конца|Uma sessão completa|Пройди диалог по порядку, затем закрой ответ и озвучь обе роли. В конце поменяй правое колено на левое.
c0|Bom dia, posso *entrar?|Добрый день, можно войти?|Пациент · начало приёма
c0|Claro, faça *favor de entrar.|Конечно, проходите, пожалуйста.|Специалист · приглашение
c1|Como se sente *hoje?|Как вы сегодня себя чувствуете?|Специалист · вопрос
c3|Hoje dói-me mais o *joelho.|Сегодня у меня сильнее болит колено.|Пациент · жалоба
c3|Pode mostrar-me *onde?|Покажете мне, где именно?|Специалист · уточнение
inner|Aqui, na parte de *dentro.|Здесь, с внутренней стороны.|Пациент · локализация
c2|Desde *quando?|С каких пор?|Специалист · длительность
c11|Desde ontem, depois de subir as *escadas.|Со вчерашнего дня, после подъёма по лестнице.|Пациент · обстоятельства
p3|Pode sentar-se aqui na *marquesa?|Можете сесть сюда на кушетку?|Специалист · просьба
p3|Assim está *bem?|Так подойдёт?|Пациент · уточнение
c1|Sim, vou chamar o *fisioterapeuta.|Да, я позову физиотерапевта.|Стажёр · следующий шаг
c0|Muito *obrigado, até à próxima.|Большое спасибо, до следующей встречи.|Пациент · женщина скажет obrigada
`;
