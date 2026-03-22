const Job = require('../models/job');

exports.getAll = async (req, res, next) => {
  try {
    const jobs = await Job.findAll({
      where: { userId: req.user.userId },
      order: [['createdAt', 'DESC']]
    });
    res.json(jobs);
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const job = await Job.findOne({
      where: { id: req.params.id, userId: req.user.userId }
    });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { company, role, status, notes, appliedDate } = req.body;
    if (!company || !role)
      return res.status(400).json({ error: 'Company and role are required' });

    const job = await Job.create({
      company, role, status, notes, appliedDate,
      userId: req.user.userId
    });
    res.status(201).json(job);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const job = await Job.findOne({
      where: { id: req.params.id, userId: req.user.userId }
    });
    if (!job) return res.status(404).json({ error: 'Job not found' });

    await job.update(req.body);
    res.json(job);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const job = await Job.findOne({
      where: { id: req.params.id, userId: req.user.userId }
    });
    if (!job) return res.status(404).json({ error: 'Job not found' });

    await job.destroy();
    res.json({ message: 'Job deleted' });
  } catch (err) { next(err); }
};

exports.stats = async (req, res, next) => {
  try {
    const jobs = await Job.findAll({ where: { userId: req.user.userId } });
    const stats = {
      total: jobs.length,
      applied: jobs.filter(j => j.status === 'applied').length,
      interview: jobs.filter(j => j.status === 'interview').length,
      offer: jobs.filter(j => j.status === 'offer').length,
      rejected: jobs.filter(j => j.status === 'rejected').length,
    };
    res.json(stats);
  } catch (err) { next(err); }
};