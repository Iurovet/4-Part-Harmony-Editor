const { Factory, EasyScore, System } = VexFlow;

VexFlow.loadFonts('Bravura', 'Academico').then(() => {
  const vf = new Factory({
    renderer: { elementId: 'output', width: 500, height: 500 },
  });

  const score = vf.EasyScore();
  const system = vf.System();

  system
    .addStave({
      voices: [
        score.voice(score.notes('C#5/q, B4, A4, G#4', { stem: 'up' })),
        score.voice(score.notes('C#4/h, C#4', { stem: 'down' })),
      ],
    })
    .addClef('treble')
    .addTimeSignature('4/4');

  system
    .addStave({
      voices: [
        score.voice(score.notes('C#4/q, B3, A3, G#3', { clef: 'bass', stem: 'up' })),
        score.voice(score.notes('C#3/h, C#3', { clef: 'bass', stem: 'down' })),
      ],
    })
    .addClef('bass')
    .addTimeSignature('4/4');

  vf.draw();
});